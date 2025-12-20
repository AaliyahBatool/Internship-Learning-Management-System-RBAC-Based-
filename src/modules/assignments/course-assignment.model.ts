import mongoose, { Schema, Document } from 'mongoose';

export interface ICourseAssignment extends Document {
  student: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  assignedBy: mongoose.Types.ObjectId;
  assignedAt: Date;
}

const CourseAssignmentSchema = new Schema<ICourseAssignment>(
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
    assignedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    assignedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// 🔒 HARD RULE: one course per student only once
CourseAssignmentSchema.index(
  { student: 1, course: 1 },
  { unique: true }
);

export const CourseAssignment = mongoose.model<ICourseAssignment>(
  'CourseAssignment',
  CourseAssignmentSchema
);