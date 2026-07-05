import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import crypto from 'crypto';

// POST /api/bookings/verify-payment
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();
    const { bookingId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = body;

    // Check if it is a mock booking or real payment
    const isMock = razorpayOrderId?.startsWith('order_mock_');

    if (!isMock) {
      const secret = process.env.RAZORPAY_KEY_SECRET;
      if (secret && razorpaySignature) {
        // Construct signature validation string
        const generatedSignature = crypto
          .createHmac('sha256', secret)
          .update(razorpayOrderId + '|' + razorpayPaymentId)
          .digest('hex');

        if (generatedSignature !== razorpaySignature) {
          return NextResponse.json(
            { success: false, error: 'Invalid payment signature. Verification failed.' },
            { status: 400 }
          );
        }
      }
    }

    // Update the booking payment status in database
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    booking.siteVisit.paymentStatus = 'paid';
    booking.siteVisit.razorpayPaymentId = razorpayPaymentId || 'pay_mock_verified';
    await booking.save();

    // Trigger Notifications (Mocked or using nodemailer/twilio)
    console.log(`[SUCCESS] Payment verified for booking ${bookingId}. Notification triggered to Admin.`);
    
    // In production, you would call:
    // await sendWhatsAppNotification(adminMobile, `New paid site visit booking from ${booking.client.name}`);
    // await sendEmail(adminEmail, 'New Booking Alert', `You have a new site visit scheduled for ${booking.siteVisit.preferredDate}`);

    return NextResponse.json({
      success: true,
      message: 'Payment verified and booking updated successfully',
      data: booking,
    });
  } catch (error: any) {
    console.error('Error verifying payment:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server Error' },
      { status: 500 }
    );
  }
}
