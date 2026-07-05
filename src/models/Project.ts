import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  category: 'ongoing' | 'completed' | '3d_design';
  location: string;
  images: string[];
  videoUrl?: string;
  beforeAfter?: {
    beforeImage?: string;
    afterImage?: string;
  };
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, enum: ['ongoing', 'completed', '3d_design'], required: true },
    location: { type: String, required: true },
    images: { type: [String], required: true },
    videoUrl: { type: String },
    beforeAfter: {
      beforeImage: { type: String },
      afterImage: { type: String },
    },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Project: Model<IProject> = mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);

export default Project;
