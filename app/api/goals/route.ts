import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { connectToDatabase } from "@/lib/db";
import { Goal } from "@/models/Goal";

const JWT_SECRET = process.env.JWT_SECRET!;

function getUserIdFromRequest(req: NextRequest): string | null {
  const auth = req.headers.get("authorization");
  if (!auth?.startsWith("Bearer ")) return null;
  const token = auth.slice(7);
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { userId: string };
    return payload.userId;
  } catch {
    return null;
  }
}

export async function GET(req: NextRequest) {
  await connectToDatabase();
  const userId = getUserIdFromRequest(req);
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const goals = await Goal.find({ userId }).sort({ createdAt: -1 });
  return NextResponse.json(goals);
}

export async function POST(req: NextRequest) {
  await connectToDatabase();
  const userId = getUserIdFromRequest(req);
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { title, description, category, deadline, status } = body;

  if (!title) {
    return NextResponse.json({ message: "Title is required" }, { status: 400 });
  }

  const goal = await Goal.create({
    userId,
    title,
    description,
    category,
    deadline: deadline ? new Date(deadline) : undefined,
    status: status || "pending",
  });

  return NextResponse.json(goal, { status: 201 });
}