// models/Note.ts
import mongoose, { Schema, Model, Document } from "mongoose";

export interface INoteSummary {
  keyConcepts: string[];
  importantPoints: string[];
  revisionNotes: string[];
}

export interface INote extends Document {
  userId: mongoose.Types.ObjectId;
  rawText: string;
  summary: INoteSummary;
  topics: string[];
}

const NoteSummarySchema = new Schema<INoteSummary>(
  {
    keyConcepts: { type: [String], default: [] },
    importantPoints: { type: [String], default: [] },
    revisionNotes: { type: [String], default: [] },
  },
  { _id: false }
);

const NoteSchema = new Schema<INote>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    rawText: { type: String, required: true },
    summary: { type: NoteSummarySchema, required: true },
    topics: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const Note: Model<INote> =
  mongoose.models.Note || mongoose.model<INote>("Note", NoteSchema);