import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IEmployee extends Document {
  name: string;
  email: string;
  mobile: string;
  role: 'engineer' | 'plumber' | 'electrician' | 'interior_designer';
  status: 'active' | 'inactive';
  assignedBookings: mongoose.Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    mobile: { type: String, required: true },
    role: {
      type: String,
      enum: ['engineer', 'plumber', 'electrician', 'interior_designer'],
      required: true,
    },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    assignedBookings: [{ type: Schema.Types.ObjectId, ref: 'Booking', default: [] }],
  },
  { timestamps: true }
);

const Employee: Model<IEmployee> = mongoose.models.Employee || mongoose.model<IEmployee>('Employee', EmployeeSchema);

export default Employee;
