// models/User.ts
import mongoose, { Schema, Model, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash: string;

  // Gamification
  xp: number;
  reputation: number;
  level: number;
  streak: number;

  // For matching + AI
  interests: string[]; // ["DSA", "OS", "DBMS"]
  currentSemester?: number;
  preferredStudyTimes?: {
    // optional simple window for now
    start: string; // "20:00"
    end: string;   // "22:00"
  };

  bio?: string;
}

const PreferredTimesSchema = new Schema(
  {
    start: { type: String },
    end: { type: String },
  },
  { _id: false }
);

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },

    xp: { type: Number, default: 0 },
    reputation: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    streak: { type: Number, default: 0 },

    interests: { type: [String], default: [] },
    currentSemester: { type: Number },
    preferredStudyTimes: { type: PreferredTimesSchema },

    bio: { type: String },
  },
  { timestamps: true }
);

export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);