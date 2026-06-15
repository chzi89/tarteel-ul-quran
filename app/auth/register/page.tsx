"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { useGlobalState, Role } from "@/components/StateContext";
import { UserPlus, Mail, Lock, User, BookOpen, UserCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function Register() {
  const router = useRouter();
  const { courses, registerStudent, registerTeacher, login } = useGlobalState();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState<Role>("student");
  const [selectedCourse, setSelectedCourse] = useState("tajweed-course");
  const [qualification, setQualification] = useState("Graduate of Islamic Studies");
  const [specialization, setSpecialization] = useState("Tajweed rules & Phonics");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      if (selectedRole === "student") {
        await registerStudent(name, email, selectedCourse, password);
      } else if (selectedRole === "teacher") {
        await registerTeacher(name, email, password, qualification, specialization);
      }

      await login(email, selectedRole, password);
      router.push(`/dashboard/${selectedRole}`);
    } catch {
      setError("Registration failed. Please try again with a different email.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />

      <main className="relative `flex-grow` flex items-center justify-center py-16 px-4">
        <IslamicBackground />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-lg glass-card rounded-3xl p-8 border border-teal-500/5 shadow-2xl text-left"
        >
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <UserPlus className="h-6 w-6 text-primary" />
              <span>Student Registration</span>
            </h1>
            <p className="text-xs text-slate-500">
              Enroll in a program and launch your custom Quran e-learning calendar.
            </p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-600 rounded-lg text-xs font-semibold text-center">
              {error}
            </div>
          )}

          {/* Registration Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    placeholder="Omar Farooq"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    placeholder="name@academy.com"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Account Type</label>
                <div className="relative">
                  <UserCheck className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value as Role)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                  >
                    <option value="student">Student</option>
                    <option value="teacher">Teacher (Instructor)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Course select if student */}
            {selectedRole === "student" && (
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">Select Initial Program</label>
                <div className="relative">
                  <BookOpen className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                  >
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title} ({course.level}) - {course.price}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Qualifications if teacher */}
            {selectedRole === "teacher" && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Qualifications</label>
                  <input
                    type="text"
                    required
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    placeholder="e.g. B.A. Al-Azhar University"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Specialization</label>
                  <input
                    type="text"
                    required
                    value={specialization}
                    onChange={(e) => setSpecialization(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    placeholder="e.g. Hifz-ul-Quran & Tajweed"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors mt-6"
            >
              <span>Submit Registration</span>
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-8 text-center text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800/80 pt-6">
            <span>Already have an account? </span>
            <Link
              href="/auth/login"
              className="font-bold text-primary hover:text-primary-hover"
            >
              Log In
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
