import mongoose, { Schema, Document } from 'mongoose';

export interface IChapterProgress extends Document {
  student: mongoose.Types.ObjectId;
  course: mongoose.Types.ObjectId;
  chapter: mongoose.Types.ObjectId;
  completed: boolean;
  completedAt?: Date;
}

const ChapterProgressSchema = new Schema<IChapterProgress>(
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
    chapter: {
      type: Schema.Types.ObjectId,
      ref: 'Chapter',
      required: true
    },
    completed: {
      type: Boolean,
      default: false
    },
    completedAt: {
      type: Date
    }
  },
  { timestamps: true }
);

ChapterProgressSchema.index(
  { student: 1, course: 1, chapter: 1 },
  { unique: true }
);

export const ChapterProgress = mongoose.model<IChapterProgress>(
  'ChapterProgress',
  ChapterProgressSchema
);
