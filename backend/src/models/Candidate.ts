import mongoose, { Schema, Document } from 'mongoose';

// super flexible schema - accepts any fields
// only email is required and indexed
export interface ICandidate extends Document {
  [key: string]: any;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const CandidateSchema = new Schema<ICandidate>(
  {
    email: { type: String, required: true, unique: true },
  },
  {
    timestamps: true,
    strict: false, // allows any additional fields
  }
);

export const Candidate = mongoose.model<ICandidate>('Candidate', CandidateSchema);
