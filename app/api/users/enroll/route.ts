import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import User from "@/lib/models/User";
import Course from "@/lib/models/Course";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import { seedDemoData } from "@/lib/seed";

export async function POST(req: Request) {
  const body = await req.json();
  const { courseId } = body as { courseId: string };

  if (!courseId) {
    return NextResponse.json({ error: "Course ID is required." }, { status: 400 });
  }

  await dbConnect();
  await seedDemoData();

  const cookieStore = await cookies();
  const token = cookieStore.get("tarteel_token")?.value;
  if (!token) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  try {
    const payload = verifyToken(token);
    if (payload.role !== "student") {
      return NextResponse.json({ error: "Only students can enroll in courses." }, { status: 403 });
    }

    const course = await Course.findOne({ id: courseId });
    if (!course) {
      return NextResponse.json({ error: "Course not found." }, { status: 404 });
    }

    const user = await User.findById(payload.id);
    if (!user) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const alreadyEnrolled = user.enrolledCourses?.includes(courseId);
    if (!alreadyEnrolled) {
      user.enrolledCourses = [...(user.enrolledCourses || []), courseId];
      await user.save();
      await Course.findOneAndUpdate({ id: courseId }, { $inc: { studentsCount: 1 } });
    }

    const { password: _, ...userData } = user.toObject();
    return NextResponse.json({ user: userData });
  } catch (error) {
    return NextResponse.json({ error: "Could not enroll." }, { status: 401 });
  }
}
