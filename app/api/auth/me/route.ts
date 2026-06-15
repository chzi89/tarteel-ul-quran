import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import dbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import { verifyToken } from "@/lib/auth";
import { seedDemoData } from "@/lib/seed";

export async function GET() {
  await dbConnect();
  await seedDemoData();

  const cookieStore = await cookies();
  const token = cookieStore.get("tarteel_token")?.value;
  if (!token) {
    return NextResponse.json({ user: null });
  }

  try {
    const payload = verifyToken(token);
    const user = await User.findById(payload.id).select("-password").lean();
    if (!user) {
      return NextResponse.json({ user: null });
    }
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ user: null });
  }
}
