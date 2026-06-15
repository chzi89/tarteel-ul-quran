import { Schema, model, models } from "mongoose";

export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface ICourse {
  id: string;
  title: string;
  description: string;
  duration: string;
  level: CourseLevel;
  teacher: string;
  studentsCount: number;
  price: string;
  image?: string;
}

const CourseSchema = new Schema<ICourse>(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    duration: { type: String, required: true },
    level: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], required: true },
    teacher: { type: String, required: true },
    studentsCount: { type: Number, required: true, default: 0 },
    price: { type: String, required: true },
    image: { type: String },
  },
  { timestamps: true }
);

const Course = models.Course || model<ICourse>("Course", CourseSchema);
export default Course;
