import mongoose, { Schema, Document } from "mongoose";

export interface ICourse extends Document {
  title: string;
  description: string;
  mentor: mongoose.Types.ObjectId;
  isPublished: boolean;
}

const CourseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    mentor: { type: Schema.Types.ObjectId, ref: "User", required: true },
    version: {
      type: Number,
      default: 1,
    },
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Course = mongoose.model<ICourse>("Course", CourseSchema);
