import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import dbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import { signToken } from "@/lib/auth";
import { seedDemoData } from "@/lib/seed";

export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, password, role, qualification, specialization } = body as {
    name: string;
    email: string;
    password: string;
    role: string;
    qualification?: string;
    specialization?: string;
  };

  if (!name || !email || !password || !role) {
    return NextResponse.json({ error: "Name, email, password and role are required." }, { status: 400 });
  }

  await dbConnect();
  await seedDemoData();

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return NextResponse.json({ error: "A user with that email already exists." }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password: hashedPassword,
    role,
    qualification,
    specialization,
    enrolledCourses: role === "student" ? [] : undefined,
  });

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
