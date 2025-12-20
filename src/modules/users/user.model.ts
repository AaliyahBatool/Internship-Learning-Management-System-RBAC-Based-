import mongoose, { Schema, Document } from 'mongoose';

export type UserRole = 'student' | 'mentor' | 'admin';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  isApproved: boolean;
  createdAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ['student', 'mentor', 'admin'],
      required: true
    },
    isApproved: {
      type: Boolean,
      default: function (this: IUser) {
        return this.role !== 'mentor';
      }
    }
  },
  {
    timestamps: true
  }
);

export const User = mongoose.model<IUser>('User', UserSchema);
