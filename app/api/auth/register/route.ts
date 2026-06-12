import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, password } = body;

  // TODO: insert into DB; for now, just echo back
  return NextResponse.json({
    token: "mock-jwt-token",
    user: {
      _id: "1",
      name,
      email,
      xp: 0,
      reputation: 0,
      level: 1,
    },
  });
}