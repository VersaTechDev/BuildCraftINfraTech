import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Razorpay from 'razorpay';

// Initialize Razorpay (fallback to mock if not configured)
const razorpayKeyId = process.env.RAZORPAY_KEY_ID;
const razorpayKeySecret = process.env.RAZORPAY_KEY_SECRET;

let razorpay: Razorpay | null = null;
if (razorpayKeyId && razorpayKeySecret) {
  razorpay = new Razorpay({
    key_id: razorpayKeyId,
    key_secret: razorpayKeySecret,
  });
}

// GET /api/bookings - Track booking by ID or Mobile
export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const mobile = searchParams.get('mobile');

    if (!id && !mobile) {
      return NextResponse.json(
        { success: false, error: 'Please provide booking ID or Mobile number' },
        { status: 400 }
      );
    }

    let query: any = {};
    if (id) {
      // Validate ObjectId format
      if (id.match(/^[0-9a-fA-F]{24}$/)) {
        query._id = id;
      } else {
        return NextResponse.json(
          { success: false, error: 'Invalid Booking ID format' },
          { status: 400 }
        );
      }
    } else if (mobile) {
      query['client.mobile'] = mobile;
    }

    const bookings = await Booking.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: bookings });
  } catch (error: any) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server Error' },
      { status: 500 }
    );
  }
}

// POST /api/bookings - Submit booking, generate Razorpay Order ID
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { client, serviceDetails, siteVisit } = body;

    if (!client || !serviceDetails || !siteVisit) {
      return NextResponse.json(
        { success: false, error: 'Missing required booking fields' },
        { status: 400 }
      );
    }

    // Create the booking entry in 'pending' status
    const booking = new Booking({
      client,
      serviceDetails,
      siteVisit: {
        preferredDate: new Date(siteVisit.preferredDate),
        charge: 1200,
        paymentStatus: 'unpaid',
      },
      status: 'pending',
    });

    let orderId = `order_mock_${Math.random().toString(36).substring(2, 11)}`;

    if (razorpay) {
      try {
        const order = await razorpay.orders.create({
          amount: 1200 * 100, // Amount in paise (₹1200.00)
          currency: 'INR',
          receipt: booking._id.toString(),
        });
        orderId = order.id;
      } catch (err) {
        console.error('Razorpay Order Creation Failed, falling back to mock:', err);
      }
    }

    booking.siteVisit.razorpayOrderId = orderId;
    await booking.save();

    return NextResponse.json({
      success: true,
      data: {
        bookingId: booking._id,
        razorpayOrderId: orderId,
        amount: 1200,
        keyId: razorpayKeyId || 'rzp_test_mockkey123456789',
        client,
      },
    });
  } catch (error: any) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server Error' },
      { status: 500 }
    );
  }
}
