// models/StudyRoom.ts
import mongoose, { Schema, Model, Document } from "mongoose";

export interface IStudyRoomMember {
  userId: mongoose.Types.ObjectId;
  joinedAt: Date;
}

export interface IStudyRoom extends Document {
  name: string;
  description?: string;
  topic?: string;
  createdBy: mongoose.Types.ObjectId;
  members: IStudyRoomMember[];
  isActive: boolean;
}

const StudyRoomMemberSchema = new Schema<IStudyRoomMember>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    joinedAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const StudyRoomSchema = new Schema<IStudyRoom>(
  {
    name: { type: String, required: true },
    description: { type: String },
    topic: { type: String },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    members: { type: [StudyRoomMemberSchema], default: [] },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const StudyRoom: Model<IStudyRoom> =
  mongoose.models.StudyRoom ||
  mongoose.model<IStudyRoom>("StudyRoom", StudyRoomSchema);