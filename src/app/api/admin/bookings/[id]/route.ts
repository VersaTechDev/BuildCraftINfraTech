import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Employee from '@/models/Employee';

// PATCH /api/admin/bookings/[id]
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await request.json();
    const { status, scheduledDate, assignedEngineerId, adminNotes } = body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return NextResponse.json(
        { success: false, error: 'Booking not found' },
        { status: 404 }
      );
    }

    // Update fields if provided
    if (status) {
      booking.status = status;
    }
    if (scheduledDate) {
      booking.siteVisit.scheduledDate = new Date(scheduledDate);
    }
    if (assignedEngineerId) {
      // Validate engineer exists
      const engineerExists = await Employee.findById(assignedEngineerId);
      if (engineerExists) {
        booking.assignedEngineer = assignedEngineerId;
        
        // Add booking to engineer's assigned bookings if not already added
        if (!engineerExists.assignedBookings.includes(booking._id as any)) {
          engineerExists.assignedBookings.push(booking._id as any);
          await engineerExists.save();
        }
      }
    }
    if (adminNotes !== undefined) {
      booking.adminNotes = adminNotes;
    }

    booking.updatedAt = new Date();
    await booking.save();

    // Trigger notification based on status
    if (status === 'approved' || status === 'scheduled') {
      const visitDateString = booking.siteVisit.scheduledDate
        ? new Date(booking.siteVisit.scheduledDate).toLocaleDateString()
        : booking.siteVisit.preferredDate.toLocaleDateString();

      console.log(`[NOTIFICATION] Status updated to "${status}". Sent WhatsApp message to client ${booking.client.mobile}: "Your site visit for AR Buildcraft has been scheduled for ${visitDateString}. Engineer details will follow."`);
      
      // Twilio / Nodemailer implementation skeleton
      // sendWhatsApp(`whatsapp:${booking.client.mobile}`, `Dear ${booking.client.name}, your site visit has been scheduled for ${visitDateString}.`);
    }

    // Populate the newly updated booking and return it
    const updatedBooking = await Booking.findById(id).populate('assignedEngineer');

    return NextResponse.json({ success: true, data: updatedBooking });
  } catch (error: any) {
    console.error('Error updating booking:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Server Error' },
      { status: 500 }
    );
  }
}
