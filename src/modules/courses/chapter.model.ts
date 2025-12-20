import mongoose, { Schema, Document } from 'mongoose';

export interface IChapter extends Document {
  course: mongoose.Types.ObjectId;
  title: string;
  content: string;
  sequenceNumber: number;
}

const ChapterSchema = new Schema<IChapter>(
  {
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
      required: true
    },
    title: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    },
    sequenceNumber: {
      type: Number,
      required: true
    }
  },
  { timestamps: true }
);

ChapterSchema.index(
  { course: 1, sequenceNumber: 1 },
  { unique: true }
);

export const Chapter = mongoose.model<IChapter>('Chapter', ChapterSchema);
