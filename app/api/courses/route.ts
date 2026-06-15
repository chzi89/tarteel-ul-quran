import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Course from "@/lib/models/Course";
import { seedDemoData } from "@/lib/seed";

export async function GET() {
  await dbConnect();
  await seedDemoData();

  const courses = await Course.find({}).lean();
  return NextResponse.json({ courses });
}
