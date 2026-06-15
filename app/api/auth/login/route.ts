import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import dbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import { signToken } from "@/lib/auth";
import { seedDemoData } from "@/lib/seed";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, password, role } = body as { email: string; password: string; role: string };

  if (!email || !password || !role) {
    return NextResponse.json({ error: "Email, password, and role are required." }, { status: 400 });
  }

  await dbConnect();
  await seedDemoData();

  const user = await User.findOne({ email: email.toLowerCase(), role });
  if (!user) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const token = signToken({ id: user._id.toString(), email: user.email, role: user.role });
  const cookieStore = await cookies();
  cookieStore.set({
    name: "tarteel_token",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  const { password: _, ...userData } = user.toObject();
  return NextResponse.json({ user: userData });
}
