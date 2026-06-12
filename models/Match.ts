// models/Match.ts
import mongoose, { Schema, Model, Document } from "mongoose";

export interface IMatch extends Document {
  userAId: mongoose.Types.ObjectId;
  userBId: mongoose.Types.ObjectId;
  matchScore: number; // 0..1
  sharedInterests: string[];
  status: "suggested" | "accepted" | "rejected";
}

const MatchSchema = new Schema<IMatch>(
  {
    userAId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userBId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    matchScore: { type: Number, required: true },
    sharedInterests: { type: [String], default: [] },
    status: {
      type: String,
      enum: ["suggested", "accepted", "rejected"],
      default: "suggested",
    },
  },
  { timestamps: true }
);

export const Match: Model<IMatch> =
  mongoose.models.Match || mongoose.model<IMatch>("Match", MatchSchema);