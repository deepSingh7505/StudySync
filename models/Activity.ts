// models/Activity.ts
import mongoose, { Schema, Model, Document } from "mongoose";

export type ActivityType =
  | "goal_created"
  | "goal_completed"
  | "session_logged"
  | "room_joined"
  | "room_left"
  | "match_created";

export interface IActivity extends Document {
  userId: mongoose.Types.ObjectId;
  type: ActivityType;
  xpChange: number;
  reputationChange: number;
  metadata?: Record<string, any>;
}

const ActivitySchema = new Schema<IActivity>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, required: true },
    xpChange: { type: Number, default: 0 },
    reputationChange: { type: Number, default: 0 },
    metadata: { type: Schema.Types.Mixed },
  },
  { timestamps: true }
);

export const Activity: Model<IActivity> =
  mongoose.models.Activity ||
  mongoose.model<IActivity>("Activity", ActivitySchema);