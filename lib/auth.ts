import jwt from "jsonwebtoken";
import { UserRole } from "@/lib/models/User";

const secret = process.env.JWT_SECRET;
if (!secret) {
  throw new Error("Please define JWT_SECRET in your .env.local file.");
}
const jwtSecret: string = secret;

export interface JwtPayload {
  id: string;
  email: string;
  role: UserRole;
}

export function signToken(payload: JwtPayload) {
  return jwt.sign(payload, jwtSecret, { expiresIn: "7d" });
}

export function verifyToken(token: string) {
  const decoded = jwt.verify(token, jwtSecret);
  if (!decoded || typeof decoded !== "object") {
    throw new Error("Invalid token payload");
  }
  return decoded as JwtPayload;
}
