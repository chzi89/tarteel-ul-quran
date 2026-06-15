import { Schema, model, models } from "mongoose";

export type UserRole = "student" | "teacher" | "admin";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  avatar?: string;
  enrolledCourses?: string[];
  qualification?: string;
  specialization?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["student", "teacher", "admin"], required: true, default: "student" },
    avatar: { type: String },
    enrolledCourses: { type: [String], default: [] },
    qualification: { type: String },
    specialization: { type: String },
  },
  { timestamps: true }
);

const User = models.User || model<IUser>("User", UserSchema);
export default User;
