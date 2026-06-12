// models/Goal.ts
import mongoose, { Schema, Model, Document } from "mongoose";

export type GoalStatus = "pending" | "in-progress" | "completed";

export interface IGoal extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  category?: string; // "DSA", "OS", "Exam", etc.
  deadline?: Date;
  status: GoalStatus;

  xpEarned?: number;
  reputationEarned?: number;
  completedAt?: Date;
}

const GoalSchema = new Schema<IGoal>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    deadline: { type: Date },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed"],
      default: "pending",
    },

    xpEarned: { type: Number },
    reputationEarned: { type: Number },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

export const Goal: Model<IGoal> =
  mongoose.models.Goal || mongoose.model<IGoal>("Goal", GoalSchema);