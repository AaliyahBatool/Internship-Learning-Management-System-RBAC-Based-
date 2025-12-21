import mongoose, { Schema, Document } from 'mongoose';
import crypto from 'crypto';

export interface ICertificate extends Document {
  student: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  issuedBy: mongoose.Types.ObjectId;
  issuedAt: Date;
  courseVersion: number;
  verificationCode: string;
}

const CertificateSchema = new Schema<ICertificate>(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    issuedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    issuedAt: {
      type: Date,
      default: Date.now,
      immutable: true
    },
    courseVersion: {
      type: Number,
      required: true
    },
    verificationCode: {
      type: String,
      unique: true,
      immutable: true
    }
  },
  { timestamps: true }
);

CertificateSchema.pre('save', function (next) {
  if (!this.verificationCode) {
    this.verificationCode = crypto.randomUUID();
  }
  next();
});

// 🔒 Prevent duplicate certificates for same course version
CertificateSchema.index(
  { student: 1, course: 1, courseVersion: 1 },
  { unique: true }
);

export const Certificate = mongoose.model<ICertificate>(
  'Certificate',
  CertificateSchema
);
