import mongoose, { Schema, Document } from 'mongoose';

export interface IApplication extends Document {
  candidateEmail: string;
  jobRequestId: string;
  companyName: string;
  companyLogo?: string;
  recruiterName: string;
  jobTitle: string;
  location: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  salary?: string;
  description: string;
  requiredSkills: string[];
  status: 'interested' | 'applied' | 'not-interested' | 'accepted' | 'rejected';
  appliedDate: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicationSchema = new Schema<IApplication>(
  {
    candidateEmail: { type: String, required: true, index: true },
    jobRequestId: { type: String, required: true },
    companyName: { type: String, required: true },
    companyLogo: { type: String },
    recruiterName: { type: String, required: true },
    jobTitle: { type: String, required: true },
    location: { type: String, required: true },
    jobType: { 
      type: String, 
      enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
      required: true 
    },
    salary: { type: String },
    description: { type: String, required: true },
    requiredSkills: [{ type: String }],
    status: { 
      type: String, 
      enum: ['interested', 'applied', 'not-interested', 'accepted', 'rejected'],
      default: 'interested' 
    },
    appliedDate: { type: Date, default: Date.now },
  },
  {
    timestamps: true, // auto createdAt/updatedAt
  }
);

// prevent user from applying twice to same job
ApplicationSchema.index({ candidateEmail: 1, jobRequestId: 1 }, { unique: true });

export const Application = mongoose.model<IApplication>('Application', ApplicationSchema);
