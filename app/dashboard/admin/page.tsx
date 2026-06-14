"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useGlobalState } from "@/components/StateContext";
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  DollarSign, 
  TrendingUp, 
  Plus, 
  ShieldCheck, 
  UserX,
  CreditCard,
  CheckCircle2,
  FileSpreadsheet,
  Settings
} from "lucide-react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

export default function AdminDashboard() {
  const { 
    students, 
    teachers, 
    courses, 
    fees, 
    setStudents, 
    registerCourse, 
    registerTeacher, 
    payFee 
  } = useGlobalState();

  const [activeTab, setActiveTab] = useState("overview");

  // Add Course Form State
  const [courseTitle, setCourseTitle] = useState("");
  const [courseTeacher, setCourseTeacher] = useState("Qari Muhammad Anas");
  const [courseLevel, setCourseLevel] = useState("Beginner");
  const [coursePrice, setCoursePrice] = useState("$45/month");
  const [courseDuration, setCourseDuration] = useState("3 Months");
  const [courseDesc, setCourseDesc] = useState("");
  const [courseSuccess, setCourseSuccess] = useState(false);

  // Add Teacher Form State
  const [teacherName, setTeacherName] = useState("");
  const [teacherEmail, setTeacherEmail] = useState("");
  const [teacherQual, setTeacherQual] = useState("");
  const [teacherSpec, setTeacherSpec] = useState("");
  const [teacherSuccess, setTeacherSuccess] = useState(false);

  // Fee ledger success indicator
  const [feeSuccess, setFeeSuccess] = useState(false);

  const sidebarItems = [
    { label: "Overview", icon: TrendingUp, id: "overview" },
    { label: "Student Directory", icon: GraduationCap, id: "students" },
    { label: "Teacher Directory", icon: Users, id: "teachers" },
    { label: "Manage Courses", icon: BookOpen, id: "courses" },
    { label: "Fee Ledger", icon: DollarSign, id: "ledger" },
  ];

  // Quick stats
  const totalStudents = students.length;
  const totalTeachers = teachers.length;
  const totalCourses = courses.length;
  const totalRevenue = fees.filter(f => f.status === "paid").reduce((acc, curr) => acc + curr.amount, 0);

  // Toggle student suspend/activate status
  const handleToggleStudentStatus = (studentId: string) => {
    const updated = students.map((std) => {
      if (std.id === studentId) {
        return {
          ...std,
          status: std.status === "active" ? "suspended" : ("active" as const),
        };
      }
      return std;
    });
    setStudents(updated);
    localStorage.setItem("tarteel_students", JSON.stringify(updated));
  };

  // Pay Fee Ledger record
  const handleMarkFeePaid = (feeId: string) => {
    payFee(feeId);
    setFeeSuccess(true);
    confetti({
      particleCount: 40,
      spread: 60,
    });
    setTimeout(() => setFeeSuccess(false), 2500);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseTitle.trim() || !courseDesc.trim()) return;

    registerCourse(
      courseTitle,
      courseDesc,
      courseDuration,
      courseLevel as "Beginner" | "Intermediate" | "Advanced",
      courseTeacher,
      coursePrice
    );

    setCourseTitle("");
    setCourseDesc("");
    setCourseSuccess(true);
    confetti({
      particleCount: 50,
      spread: 70,
    });
    setTimeout(() => setCourseSuccess(false), 3000);
  };

  const handleCreateTeacher = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherName.trim() || !teacherEmail.trim()) return;

    registerTeacher(teacherName, teacherEmail, teacherQual, teacherSpec);
    setTeacherName("");
    setTeacherEmail("");
    setTeacherQual("");
    setTeacherSpec("");
    setTeacherSuccess(true);
    confetti({
      particleCount: 50,
      spread: 70,
    });
    setTimeout(() => setTeacherSuccess(false), 3000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-8 text-left">
            {/* Widget grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Total students */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Active Students</span>
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalStudents}</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">Registered</span>
                </div>
              </div>

              {/* Total teachers */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Scholars Staff</span>
                  <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                    <Users className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalTeachers}</span>
                  <span className="text-[10px] text-slate-400 font-semibold">Certified</span>
                </div>
              </div>

              {/* Total courses */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Active Curriculums</span>
                  <div className="p-2 bg-amber-500/10 rounded-lg text-amber-600">
                    <BookOpen className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalCourses}</span>
                  <span className="text-[10px] text-amber-650 font-semibold">Programs</span>
                </div>
              </div>

              {/* Revenue */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Monthly Revenue</span>
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
                    <DollarSign className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">${totalRevenue}</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">Received invoices</span>
                </div>
              </div>
            </div>

            {/* SVG Charts Report */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Student growth SVG chart */}
              <div className="glass-card rounded-2xl p-6.5 border border-teal-500/5 shadow-sm space-y-6">
                <h3 className="font-bold text-slate-900 dark:text-white">Academy Student Intake Trend</h3>
                
                <div className="relative h-60 bg-slate-50 dark:bg-slate-950 rounded-xl p-4 overflow-hidden border border-slate-100 dark:border-slate-850 flex items-end">
                  <svg viewBox="0 0 400 150" className="w-full h-full text-primary">
                    <defs>
                      <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line x1="0" y1="37" x2="400" y2="37" stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="75" x2="400" y2="75" stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="112" x2="400" y2="112" stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1" strokeDasharray="4" />
                    {/* Area fill */}
                    <path d="M 0 150 L 0 110 L 80 95 L 160 80 L 240 60 L 320 40 L 400 20 L 400 150 Z" fill="url(#chart-grad)" />
                    {/* Path line */}
                    <path d="M 0 110 L 80 95 L 160 80 L 240 60 L 320 40 L 400 20" fill="none" stroke="currentColor" strokeWidth="3.5" />
                    {/* Plot dots */}
                    <circle cx="80" cy="95" r="4.5" className="fill-secondary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="160" cy="80" r="4.5" className="fill-secondary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="240" cy="60" r="4.5" className="fill-secondary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="320" cy="40" r="4.5" className="fill-secondary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="400" cy="20" r="4.5" className="fill-secondary stroke-white dark:stroke-slate-950 stroke-2" />
                  </svg>
                  {/* Chart X axis text */}
                  <div className="absolute bottom-2 left-0 right-0 flex justify-between px-4 text-[9px] text-slate-400 font-bold uppercase">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                  </div>
                </div>
              </div>

              {/* Revenue ledger statistics chart */}
              <div className="glass-card rounded-2xl p-6.5 border border-teal-500/5 shadow-sm space-y-6">
                <h3 className="font-bold text-slate-900 dark:text-white">Academy Billing Analysis</h3>
                <div className="relative h-60 bg-slate-50 dark:bg-slate-950 rounded-xl p-4 overflow-hidden border border-slate-100 dark:border-slate-850 flex items-end">
                  <svg viewBox="0 0 400 150" className="w-full h-full text-secondary">
                    <defs>
                      <linearGradient id="revenue-grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <line x1="0" y1="75" x2="400" y2="75" stroke="rgba(148, 163, 184, 0.1)" strokeWidth="1" strokeDasharray="4" />
                    {/* Area fill */}
                    <path d="M 0 150 L 0 130 L 80 120 L 160 100 L 240 70 L 320 50 L 400 30 L 400 150 Z" fill="url(#revenue-grad)" />
                    {/* Path line */}
                    <path d="M 0 130 L 80 120 L 160 100 L 240 70 L 320 50 L 400 30" fill="none" stroke="currentColor" strokeWidth="3.5" />
                    {/* Plot dots */}
                    <circle cx="80" cy="120" r="4.5" className="fill-primary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="160" cy="100" r="4.5" className="fill-primary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="240" cy="70" r="4.5" className="fill-primary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="320" cy="50" r="4.5" className="fill-primary stroke-white dark:stroke-slate-950 stroke-2" />
                    <circle cx="400" cy="30" r="4.5" className="fill-primary stroke-white dark:stroke-slate-950 stroke-2" />
                  </svg>
                  <div className="absolute bottom-2 left-0 right-0 flex justify-between px-4 text-[9px] text-slate-400 font-bold uppercase">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "students":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Academy Student Directory</h3>
            <p className="text-xs text-slate-450">Review enrolled students and modify suspension status toggles.</p>

            <div className="glass-card rounded-2xl overflow-hidden border border-teal-500/5 shadow-sm">
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map((student) => (
                  <div
                    key={student.id}
                    className="p-4.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div>
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{student.name}</span>
                      <p className="text-[10px] text-slate-400 mt-0.5">{student.email}</p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase block font-semibold">Status</span>
                        <span
                          className={`text-xs font-bold ${
                            student.status === "active" ? "text-emerald-500" : "text-red-500"
                          }`}
                        >
                          {student.status.toUpperCase()}
                        </span>
                      </div>

                      <button
                        onClick={() => handleToggleStudentStatus(student.id)}
                        className={`rounded-xl px-4.5 py-2.5 text-xs font-bold flex items-center gap-1.5 transition-all ${
                          student.status === "active"
                            ? "border border-red-500/20 text-red-500 hover:bg-red-50"
                            : "bg-emerald-500 text-white shadow-sm"
                        }`}
                      >
                        {student.status === "active" ? (
                          <>
                            <UserX className="h-4 w-4" />
                            <span>Suspend student</span>
                          </>
                        ) : (
                          <>
                            <ShieldCheck className="h-4 w-4" />
                            <span>Activate student</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "teachers":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Academy Teacher Roster</h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* List of teachers */}
              <div className="lg:col-span-2 space-y-4">
                {teachers.map((teacher) => (
                  <div key={teacher.id} className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-2.5">
                      <div>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{teacher.name}</h4>
                        <span className="text-[10px] text-slate-450">{teacher.email}</span>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-[9px] font-bold text-emerald-600">
                        Certified
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 space-y-1 pt-1">
                      <p>
                        <span className="font-semibold text-slate-400">Credentials:</span> {teacher.qualification}
                      </p>
                      <p>
                        <span className="font-semibold text-slate-400">Specialization:</span> {teacher.specialization}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Teacher form panel */}
              <div className="glass-card rounded-2xl p-6.5 border border-teal-500/5 shadow-sm h-fit space-y-4">
                <h4 className="font-bold text-slate-900 dark:text-white">Register New Instructor</h4>

                {teacherSuccess && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-xl text-center text-xs font-semibold">
                    ✓ Scholar registered successfully!
                  </div>
                )}

                <form onSubmit={handleCreateTeacher} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500">Instructor Name</label>
                    <input
                      type="text"
                      required
                      value={teacherName}
                      onChange={(e) => setTeacherName(e.target.value)}
                      placeholder="Sheikh Abdul Haq"
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500">Email Address</label>
                    <input
                      type="email"
                      required
                      value={teacherEmail}
                      onChange={(e) => setTeacherEmail(e.target.value)}
                      placeholder="haq@tarteel.com"
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500">Qualifications</label>
                    <input
                      type="text"
                      required
                      value={teacherQual}
                      onChange={(e) => setTeacherQual(e.target.value)}
                      placeholder="e.g. M.A. Quranic Studies, Al-Azhar"
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500">Specialization</label>
                    <input
                      type="text"
                      required
                      value={teacherSpec}
                      onChange={(e) => setTeacherSpec(e.target.value)}
                      placeholder="e.g. Ten Qira'at Recitation Master"
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-primary hover:bg-primary-hover py-2.5 text-xs font-bold text-white shadow-sm mt-3"
                  >
                    Register Instructor
                  </button>
                </form>
              </div>
            </div>
          </div>
        );

      case "courses":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Academy Course Directory</h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Courses list */}
              <div className="lg:col-span-2 space-y-4">
                {courses.map((course) => (
                  <div key={course.id} className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-2">
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">{course.title}</h4>
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary/15 text-[9px] font-bold text-amber-700 dark:text-amber-400">
                        {course.price}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {course.description}
                    </p>
                    <div className="flex gap-4 text-[10px] font-bold text-slate-400 pt-1">
                      <span>Instructor: {course.teacher}</span>
                      <span>Level: {course.level}</span>
                      <span>Duration: {course.duration}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add Course form panel */}
              <div className="glass-card rounded-2xl p-6 border border-teal-500/5 shadow-sm h-fit space-y-4">
                <h4 className="font-bold text-slate-900 dark:text-white">Launch New Course</h4>

                {courseSuccess && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-xl text-center text-xs font-semibold">
                    ✓ Course published successfully!
                  </div>
                )}

                <form onSubmit={handleCreateCourse} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500">Course Title</label>
                    <input
                      type="text"
                      required
                      value={courseTitle}
                      onChange={(e) => setCourseTitle(e.target.value)}
                      placeholder="e.g. Arabic Syntax (Nahw)"
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500">Instructor</label>
                    <select
                      value={courseTeacher}
                      onChange={(e) => setCourseTeacher(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                    >
                      {teachers.map((t) => (
                        <option key={t.id} value={t.name}>
                          {t.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500">Level</label>
                      <select
                        value={courseLevel}
                        onChange={(e) => setCourseLevel(e.target.value)}
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-500">Tuition Price</label>
                      <input
                        type="text"
                        required
                        value={coursePrice}
                        onChange={(e) => setCoursePrice(e.target.value)}
                        placeholder="e.g. $45/month"
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-500">Course Syllabus Description</label>
                    <textarea
                      required
                      rows={3}
                      value={courseDesc}
                      onChange={(e) => setCourseDesc(e.target.value)}
                      placeholder="Explain course syllabus in brief..."
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-primary hover:bg-primary-hover py-2.5 text-xs font-bold text-white shadow-sm mt-3"
                  >
                    Launch Program
                  </button>
                </form>
              </div>
            </div>
          </div>
        );

      case "ledger":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Academy Billing & Fee Ledger</h3>
            <p className="text-xs text-slate-450">Review billing transactions and simulate invoicing payments.</p>

            {feeSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-xl text-center text-xs font-semibold"
              >
                ✓ Fee transaction marked paid! This is immediately updated on the student's overview metrics.
              </motion.div>
            )}

            <div className="glass-card rounded-2xl overflow-hidden border border-teal-500/5 shadow-sm">
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {fees.map((fee) => (
                  <div
                    key={fee.id}
                    className="p-4.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">{fee.studentName}</span>
                      <p className="text-[10px] text-slate-400">
                        {fee.courseTitle} • Billing Date: {fee.dueDate}
                      </p>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase block font-semibold">Amount</span>
                        <span className="text-sm font-extrabold text-slate-900 dark:text-white">${fee.amount}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        {fee.status === "paid" ? (
                          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Paid</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => handleMarkFeePaid(fee.id)}
                            className="rounded-xl bg-primary hover:bg-primary-hover px-4 py-2 text-xs font-bold text-white shadow-sm flex items-center gap-1.5"
                          >
                            <CreditCard className="h-4 w-4" />
                            <span>Mark Paid (Simulate)</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <DashboardLayout
      sidebarItems={sidebarItems}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      title={`Admin Workspace: ${activeTab.toUpperCase()}`}
    >
      {renderTabContent()}
    </DashboardLayout>
  );
}
