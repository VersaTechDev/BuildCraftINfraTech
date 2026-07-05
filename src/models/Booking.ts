import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBooking extends Document {
  client: {
    name: string;
    mobile: string;
    email: string;
    address: string;
  };
  serviceDetails: {
    serviceType: string;
    propertyType: string;
    plotSize: number;
    budget: string;
    siteImages?: string[];
    description?: string;
  };
  siteVisit: {
    preferredDate: Date;
    scheduledDate?: Date;
    charge: number;
    paymentStatus: 'unpaid' | 'paid';
    razorpayOrderId?: string;
    razorpayPaymentId?: string;
  };
  status: 'pending' | 'approved' | 'rejected' | 'scheduled' | 'in_progress' | 'completed';
  assignedEngineer?: mongoose.Types.ObjectId;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema = new Schema(
  {
    client: {
      name: { type: String, required: true },
      mobile: { type: String, required: true },
      email: { type: String, required: true },
      address: { type: String, required: true },
    },
    serviceDetails: {
      serviceType: { type: String, required: true },
      propertyType: { type: String, required: true },
      plotSize: { type: Number, required: true },
      budget: { type: String, required: true },
      siteImages: { type: [String], default: [] },
      description: { type: String },
    },
    siteVisit: {
      preferredDate: { type: Date, required: true },
      scheduledDate: { type: Date },
      charge: { type: Number, default: 1200 },
      paymentStatus: { type: String, enum: ['unpaid', 'paid'], default: 'unpaid' },
      razorpayOrderId: { type: String },
      razorpayPaymentId: { type: String },
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'scheduled', 'in_progress', 'completed'],
      default: 'pending',
    },
    assignedEngineer: { type: Schema.Types.ObjectId, ref: 'Employee' },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> = mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
