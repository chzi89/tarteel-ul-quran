"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useGlobalState } from "@/components/StateContext";
import { 
  LayoutDashboard, 
  BookOpen, 
  Calendar, 
  FileEdit, 
  ClipboardCheck, 
  Award, 
  Clock, 
  Bell, 
  User, 
  Settings, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  BookMarked,
  ArrowRight,
  Upload,
  Download,
  CalendarDays,
  PlayCircle,
  FileCheck
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function StudentDashboard() {
  const { 
    currentUser, 
    courses, 
    students, 
    setStudents,
    assignments, 
    submitAssignment,
    notifications,
    markNotificationRead,
    clearNotifications,
    fees,
    payFee
  } = useGlobalState();

  const [activeTab, setActiveTab] = useState("overview");

  // Certificate Modal State
  const [activeCertCourse, setActiveCertCourse] = useState<{ id: string; title: string; teacher: string } | null>(null);

  // File Upload State
  const [uploadingAsgId, setUploadingAsgId] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<string>("");

  // Simulated PDF Download State
  const [downloadingPDF, setDownloadingPDF] = useState(false);

  // Profile Form State
  const [profileName, setProfileName] = useState(currentUser?.name || "Omar Farooq");
  const [profileBio, setProfileBio] = useState("Dedicated student of Quran and Tajweed, aiming to memorize the entire Book of Allah in the near future.");
  const [profilePic, setProfilePic] = useState("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100");
  const [profileSuccess, setProfileSuccess] = useState(false);

  // Settings Toggles
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const sidebarItems = [
    { label: "Dashboard", icon: LayoutDashboard, id: "overview" },
    { label: "My Courses", icon: BookOpen, id: "courses" },
    { label: "Attendance", icon: Calendar, id: "attendance" },
    { label: "Assignments", icon: FileEdit, id: "assignments" },
    { label: "Results", icon: ClipboardCheck, id: "results" },
    { label: "Certificates", icon: Award, id: "certificates" },
    { label: "Schedule", icon: Clock, id: "schedule" },
    { label: "Notifications", icon: Bell, id: "notifications" },
    { label: "Profile", icon: User, id: "profile" },
    { label: "Settings", icon: Settings, id: "settings" },
  ];

  // Match current logged-in student in dataset
  const currentStudent = students.find((s) => s.email === currentUser?.email) || students[0];

  if (!currentStudent) {
    return (
      <div className="flex h-screen items-center justify-center">
        <p className="text-sm font-semibold">Loading student profile...</p>
      </div>
    );
  }

  // Calculate Attendance statistics
  const attendanceRecord = currentStudent.attendance || {};
  const totalClasses = Object.keys(attendanceRecord).length;
  const presentClasses = Object.values(attendanceRecord).filter((s) => s === "present").length;
  const attendancePercentage = totalClasses > 0 ? Math.round((presentClasses / totalClasses) * 100) : 90;

  // Study Lesson Simulator (satisfying demo feature)
  const handleSimulateStudy = (courseId: string) => {
    const currentProgress = currentStudent.progress[courseId] || 0;
    const newProgress = Math.min(currentProgress + 10, 100);

    const updated = students.map((std) => {
      if (std.id === currentStudent.id) {
        return {
          ...std,
          progress: {
            ...std.progress,
            [courseId]: newProgress,
          },
        };
      }
      return std;
    });

    setStudents(updated);
    localStorage.setItem("tarteel_students", JSON.stringify(updated));

    if (newProgress === 100) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  // Claim Certificate Flow
  const handleClaimCertificate = (courseId: string, courseTitle: string, teacherName: string) => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
    });
    setActiveCertCourse({ id: courseId, title: courseTitle, teacher: teacherName });
  };

  // Assignment Upload
  const handleUploadSubmit = (asgId: string) => {
    if (!selectedFile) return;
    submitAssignment(asgId, selectedFile);
    setUploadingAsgId(null);
    setSelectedFile("");
    confetti({
      particleCount: 30,
      spread: 40,
    });
  };

  // PDF report mock download
  const handleDownloadPDF = () => {
    setDownloadingPDF(true);
    setTimeout(() => {
      setDownloadingPDF(false);
      alert("📥 Simulated Attendance PDF Report downloaded successfully!");
    }, 2000);
  };

  // Profile Save
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSuccess(true);
    setTimeout(() => setProfileSuccess(false), 3000);
  };

  // Render individual tabs content
  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-8 text-left">
            {/* Widgets Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Attendance percentage widget */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Attendance Score</span>
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
                    <CalendarDays className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{attendancePercentage}%</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">Target &gt;85%</span>
                </div>
                <div className="mt-3.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${attendancePercentage}%` }} />
                </div>
              </div>

              {/* Active courses count */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Active Programs</span>
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <BookOpen className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {currentStudent.enrolledCourses.length}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">Active enrollments</span>
                </div>
              </div>

              {/* Assignments pending widget */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Assignments</span>
                  <div className="p-2 bg-amber-500/10 rounded-lg text-amber-600">
                    <FileEdit className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    {assignments.filter(a => a.status === "pending").length}
                  </span>
                  <span className="text-[10px] text-amber-600 font-semibold">Tasks pending</span>
                </div>
              </div>

              {/* Fees status widget */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Outstanding Fees</span>
                  <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                    <AlertCircle className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                    ${fees.filter(f => f.studentName === currentStudent.name && f.status === "pending").reduce((acc, curr) => acc + curr.amount, 0)}
                  </span>
                  <span className="text-[10px] text-red-500 font-semibold">Pending invoice</span>
                </div>
              </div>
            </div>

            {/* Courses Overview progress list */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 glass-card rounded-2xl p-6.5 border border-teal-500/5 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <span>Learning Progress Monitor</span>
                  </h3>
                  <button onClick={() => setActiveTab("courses")} className="text-xs font-bold text-primary hover:underline">
                    View All
                  </button>
                </div>

                <div className="space-y-5">
                  {currentStudent.enrolledCourses.map((cId) => {
                    const match = courses.find((c) => c.id === cId);
                    const progressVal = currentStudent.progress[cId] || 0;
                    if (!match) return null;
                    return (
                      <div key={cId} className="space-y-2 border-b border-slate-100 dark:border-slate-850 pb-4 last:border-b-0 last:pb-0">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-sm font-bold text-slate-900 dark:text-white">{match.title}</span>
                            <p className="text-[10px] text-slate-400 font-medium">Instructor: {match.teacher}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-primary">{progressVal}%</span>
                            <button
                              onClick={() => handleSimulateStudy(cId)}
                              className="text-[10px] font-bold text-secondary border border-secondary/20 hover:bg-secondary/10 px-2 py-0.5 rounded"
                              title="Simulate Studying Lesson"
                            >
                              Study Lesson
                            </button>
                          </div>
                        </div>
                        <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                          <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: `${progressVal}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Class Schedule Quick list */}
              <div className="glass-card rounded-2xl p-6.5 border border-teal-500/5 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Clock className="h-5 w-5 text-secondary" />
                    <span>Today's Classes</span>
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl text-left space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">Tajweed Mastery</span>
                      <span className="text-[10px] font-bold text-primary">Live Now</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">4:00 PM - 5:00 PM (GMT) • Room 4</p>
                    <a
                      href="#"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[10px] font-bold text-white shadow-sm"
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      <span>Join Zoom Room</span>
                    </a>
                  </div>

                  <div className="p-3 bg-slate-55/5 border border-slate-200/40 rounded-xl text-left space-y-1.5 opacity-65">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-650">Islamic Studies</span>
                      <span className="text-[10px] text-slate-400">Scheduled</span>
                    </div>
                    <p className="text-[10px] text-slate-400 font-medium">Tomorrow 6:00 PM • Room 2</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "courses":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">My Enrolled Courses</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentStudent.enrolledCourses.map((cId) => {
                const match = courses.find((c) => c.id === cId);
                const progressVal = currentStudent.progress[cId] || 0;
                if (!match) return null;
                return (
                  <div
                    key={cId}
                    className="glass-card rounded-2xl border border-teal-500/5 p-6 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-[10px] font-bold text-primary">
                          {match.level}
                        </span>
                        <span className="text-xs text-slate-450 font-semibold">{match.duration}</span>
                      </div>
                      <h4 className="text-lg font-bold text-slate-900 dark:text-white mt-3">{match.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Instructor: {match.teacher}</p>
                      <p className="text-xs text-slate-500 mt-3.5 leading-relaxed">{match.description}</p>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-850 mt-6 pt-4 space-y-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-500">Course Progress</span>
                        <span className="font-bold text-primary">{progressVal}%</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-1.5 overflow-hidden">
                        <div className="bg-primary h-full rounded-full transition-all duration-300" style={{ width: `${progressVal}%` }} />
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleSimulateStudy(cId)}
                          className="flex-1 rounded-xl bg-primary hover:bg-primary-hover py-2.5 text-xs font-bold text-white shadow-sm text-center"
                        >
                          Simulate Lesson Study
                        </button>
                        {progressVal === 100 && (
                          <button
                            onClick={() => handleClaimCertificate(cId, match.title, match.teacher)}
                            className="flex-1 rounded-xl bg-amber-500 hover:bg-amber-600 py-2.5 text-xs font-bold text-white shadow-sm text-center"
                          >
                            Claim Certificate
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case "attendance":
        return (
          <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-100 dark:border-slate-800 pb-4 gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Attendance Records</h3>
                <p className="text-xs text-slate-450">Monthly calendar tracking of class logs.</p>
              </div>
              <button
                onClick={handleDownloadPDF}
                disabled={downloadingPDF}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 hover:bg-primary text-white px-5 py-2.5 text-xs font-bold shadow-sm disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                <span>{downloadingPDF ? "Generating PDF..." : "Download PDF Report"}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Stats panel */}
              <div className="glass-card rounded-2xl p-6.5 border border-teal-500/5 shadow-sm space-y-6">
                <h4 className="font-bold text-slate-900 dark:text-white">Monthly Summary</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 text-center">
                    <span className="text-xs font-semibold text-emerald-600 block">Classes Present</span>
                    <span className="text-2xl font-extrabold text-emerald-600 mt-1 block">{presentClasses}</span>
                  </div>
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-center">
                    <span className="text-xs font-semibold text-red-500 block">Classes Absent</span>
                    <span className="text-2xl font-extrabold text-red-500 mt-1 block">
                      {totalClasses - presentClasses}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs font-semibold text-slate-500">
                    <span>Attendance Rate</span>
                    <span>{attendancePercentage}%</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${attendancePercentage >= 85 ? "bg-emerald-500" : "bg-red-500"}`}
                      style={{ width: `${attendancePercentage}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Monthly calendar tracker view */}
              <div className="lg:col-span-2 glass-card rounded-2xl p-6 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between pb-4 border-b border-slate-150 dark:border-slate-850">
                  <span className="font-bold text-slate-900 dark:text-white">June 2026</span>
                  <div className="flex gap-4.5 text-[10px] font-bold">
                    <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500 inline-block" /> Present</span>
                    <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-red-500 inline-block" /> Absent</span>
                  </div>
                </div>

                {/* Calendar Days */}
                <div className="grid grid-cols-7 gap-2.5 pt-4 text-center">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                    <span key={d} className="text-[10px] font-bold text-slate-400 uppercase">
                      {d}
                    </span>
                  ))}
                  {/* Mock calendar tiles from June 1st to 14th */}
                  {Array.from({ length: 14 }).map((_, i) => {
                    const dayNum = i + 1;
                    const dateStr = `2026-06-${dayNum < 10 ? "0" + dayNum : dayNum}`;
                    const status = attendanceRecord[dateStr];

                    let colorClass = "bg-slate-100 text-slate-700 dark:bg-slate-850 dark:text-slate-400";
                    if (status === "present") colorClass = "bg-emerald-500 text-white shadow-sm shadow-emerald-500/20";
                    else if (status === "absent") colorClass = "bg-red-500 text-white shadow-sm shadow-red-500/20";

                    return (
                      <div
                        key={dayNum}
                        className={`aspect-square rounded-xl flex items-center justify-center text-xs font-bold ${colorClass}`}
                      >
                        {dayNum}
                      </div>
                    );
                  })}
                  {/* Empty placeholders for rest of month */}
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-square rounded-xl bg-slate-50 border border-slate-100 dark:bg-slate-950 dark:border-slate-900 flex items-center justify-center text-xs text-slate-350"
                    >
                      {15 + i}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "assignments":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Active Assignments</h3>

            <div className="space-y-4">
              {assignments.map((asg) => (
                <div
                  key={asg.id}
                  className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      {asg.courseName}
                    </span>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">{asg.title}</h4>
                    <p className="text-xs text-slate-400">Due Date: {asg.dueDate}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Status badge */}
                    {asg.status === "pending" && (
                      <span className="px-2.5 py-1 rounded-lg bg-amber-500/10 text-[10px] font-bold text-amber-600">
                        Pending Submission
                      </span>
                    )}
                    {asg.status === "submitted" && (
                      <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-[10px] font-bold text-blue-600 flex items-center gap-1">
                        <FileCheck className="h-3.5 w-3.5" />
                        <span>Submitted</span>
                      </span>
                    )}
                    {asg.status === "graded" && (
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-[10px] font-bold text-emerald-600">
                        Graded: {asg.grade}
                      </span>
                    )}

                    {/* Upload actions */}
                    {asg.status === "pending" && (
                      <button
                        onClick={() => setUploadingAsgId(asg.id)}
                        className="rounded-xl bg-primary hover:bg-primary-hover px-4 py-2.5 text-xs font-bold text-white shadow-sm flex items-center gap-1.5"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        <span>Upload Audio/File</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Simulated file upload modal overlay */}
            <AnimatePresence>
              {uploadingAsgId && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6.5 shadow-2xl text-left"
                  >
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">Upload Recitation Submission</h3>
                    <p className="text-xs text-slate-500 mb-4">
                      Submit an audio file (.mp3, .wav) containing your recitation assessment for the scholar's review.
                    </p>

                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-500">Choose Audio File</label>
                        <select
                          value={selectedFile}
                          onChange={(e) => setSelectedFile(e.target.value)}
                          className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                        >
                          <option value="">-- Select File --</option>
                          <option value="recitation_assessment_surah_mulk.mp3">recitation_assessment_surah_mulk.mp3</option>
                          <option value="memorization_chapter_baqarah.wav">memorization_chapter_baqarah.wav</option>
                        </select>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => setUploadingAsgId(null)}
                          className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-350"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleUploadSubmit(uploadingAsgId)}
                          disabled={!selectedFile}
                          className="flex-1 rounded-xl bg-primary hover:bg-primary-hover py-2.5 text-xs font-bold text-white shadow-sm disabled:opacity-50"
                        >
                          Submit File
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        );

      case "results":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Academic Results Summary</h3>

            <div className="glass-card rounded-3xl p-6 border border-teal-500/5 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center border-b border-slate-100 dark:border-slate-800/80 pb-6">
                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase">Average Grade Score</span>
                  <span className="text-3xl font-extrabold text-primary mt-1 block">A (Excellent)</span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase">Completed Courses</span>
                  <span className="text-3xl font-extrabold text-primary mt-1 block">
                    {Object.values(currentStudent.progress).filter(p => p === 100).length}
                  </span>
                </div>
                <div>
                  <span className="text-xs font-bold text-slate-400 block uppercase">Overall Rank</span>
                  <span className="text-3xl font-extrabold text-primary mt-1 block">Top 10%</span>
                </div>
              </div>

              {/* Course Grade Cards */}
              <div className="space-y-4">
                {currentStudent.enrolledCourses.map((cId) => {
                  const match = courses.find((c) => c.id === cId);
                  const progressVal = currentStudent.progress[cId] || 0;
                  const finalGrade = progressVal === 100 ? "A+" : "In Progress";
                  if (!match) return null;
                  return (
                    <div key={cId} className="flex items-center justify-between text-sm py-2 border-b border-slate-100 dark:border-slate-850 last:border-b-0 last:pb-0">
                      <div>
                        <span className="font-bold text-slate-900 dark:text-white">{match.title}</span>
                        <p className="text-[10px] text-slate-400">Progress: {progressVal}%</p>
                      </div>
                      <span className={`font-bold ${progressVal === 100 ? "text-emerald-600" : "text-amber-500"}`}>
                        {finalGrade}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case "certificates":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Credentials & Certificates</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Earn high-fidelity graduation credentials certified by scholars by study-simulating and completing courses to 100%.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentStudent.enrolledCourses.map((cId) => {
                const match = courses.find((c) => c.id === cId);
                const progressVal = currentStudent.progress[cId] || 0;
                if (!match) return null;
                const completed = progressVal === 100;
                return (
                  <div
                    key={cId}
                    className={`glass-card rounded-2xl p-6 border shadow-sm flex flex-col justify-between ${
                      completed ? "border-amber-500/25 bg-amber-500/[0.02]" : "border-slate-100 opacity-60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">{match.level}</span>
                        <Award className={`h-5 w-5 ${completed ? "text-amber-500" : "text-slate-400"}`} />
                      </div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">{match.title}</h4>
                      <p className="text-xs text-slate-450 mt-1">Instructor: {match.teacher}</p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                      {completed ? (
                        <button
                          onClick={() => handleClaimCertificate(cId, match.title, match.teacher)}
                          className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 py-2.5 text-xs font-bold text-white shadow-md text-center"
                        >
                          View Certificate
                        </button>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                            <span>In Progress</span>
                            <span>{progressVal}%</span>
                          </div>
                          <button
                            onClick={() => handleSimulateStudy(cId)}
                            className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50 text-center"
                          >
                            Study to Unlock (Simulate)
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case "schedule":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Class Schedule Planner</h3>

            <div className="space-y-4">
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm space-y-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary px-2 py-0.5 rounded-full bg-primary/10">
                    Live Room
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">Today • 4:00 PM</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">Tajweed Rules Rectification</h4>
                <p className="text-xs text-slate-500">Instructor: Qari Abdul Majid • Room 4</p>
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href="#"
                    className="rounded-xl bg-primary hover:bg-primary-hover px-4 py-2 text-xs font-bold text-white shadow-sm inline-flex items-center gap-1.5"
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>Launch Virtual Class</span>
                  </a>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm space-y-3.5 opacity-70">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-450 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800">
                    Scheduled
                  </span>
                  <span className="text-xs text-slate-450 font-semibold">Tomorrow • 6:00 PM</span>
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">Translation & Tafseer: Chapter 30</h4>
                <p className="text-xs text-slate-500">Instructor: Dr. Tariq Mahmood • Room 2</p>
              </div>
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6 text-left">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Academy Notifications</h3>
                <p className="text-xs text-slate-450">Stay informed about updates and rescheduled sessions.</p>
              </div>
              <button
                onClick={clearNotifications}
                className="text-xs font-bold text-red-500 hover:text-red-600 uppercase"
              >
                Clear All Inbox
              </button>
            </div>

            <div className="space-y-3">
              {notifications.length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-xs font-semibold">
                  Your notifications folder is empty.
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    onClick={() => markNotificationRead(notif.id)}
                    className={`p-4 rounded-2xl transition-all border border-teal-500/5 cursor-pointer text-left ${
                      notif.read
                        ? "glass-card opacity-65"
                        : "bg-primary/5 border-l-4 border-primary"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                      <span className="text-sm">{notif.title}</span>
                      <span className="text-[10px] text-slate-400 font-normal">{notif.time}</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                      {notif.message}
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        );

      case "profile":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">My Academic Profile</h3>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-3xl p-8 border border-teal-500/5 shadow-md"
            >
              {profileSuccess && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-450 font-semibold text-xs text-center">
                  ✅ Academic profile settings saved successfully!
                </div>
              )}

              <form onSubmit={handleSaveProfile} className="space-y-5">
                <div className="flex flex-col sm:flex-row items-center gap-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
                  <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-secondary shadow-md flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={profilePic} alt="Omar Farooq" className="h-full w-full object-cover" />
                  </div>
                  <div className="space-y-2 text-center sm:text-left">
                    <label className="text-xs font-bold text-slate-550 block">Profile Picture URL</label>
                    <input
                      type="text"
                      value={profilePic}
                      onChange={(e) => setProfilePic(e.target.value)}
                      className="w-full max-w-md rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-550">Student Full Name</label>
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-550">Contact Email</label>
                    <input
                      type="email"
                      disabled
                      value={currentUser?.email || ""}
                      className="w-full rounded-xl bg-slate-100 dark:bg-slate-950 px-4 py-3 text-sm border border-slate-200 dark:border-slate-850 cursor-not-allowed opacity-60"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-550">Biography & Ambitions</label>
                  <textarea
                    rows={4}
                    value={profileBio}
                    onChange={(e) => setProfileBio(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-xl bg-primary hover:bg-primary-hover px-6 py-3 text-xs font-bold text-white shadow-sm"
                >
                  Save Profile Settings
                </button>
              </form>
            </motion.div>
          </div>
        );

      case "settings":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Account Settings</h3>

            <div className="glass-card rounded-3xl p-6.5 border border-teal-500/5 shadow-sm space-y-6">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Notification Channels</h4>
                <p className="text-[11px] text-slate-450 mt-0.5">Control where you want to receive scheduler alerts.</p>
                <div className="mt-4 space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={emailNotif}
                      onChange={(e) => setEmailNotif(e.target.checked)}
                      className="rounded text-primary focus:ring-primary"
                    />
                    <span className="text-xs text-slate-650 font-semibold">Email Alerts for Schedule Changes</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={smsNotif}
                      onChange={(e) => setSmsNotif(e.target.checked)}
                      className="rounded text-primary focus:ring-primary"
                    />
                    <span className="text-xs text-slate-650 font-semibold">WhatsApp SMS Session Reminders</span>
                  </label>
                </div>
              </div>

              <div className="border-t border-slate-100 dark:border-slate-850 pt-5">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm">Security Preference</h4>
                <p className="text-[11px] text-slate-450 mt-0.5">Update credentials and security checks.</p>
                <button
                  onClick={() => alert("Simulated Change Password Flow triggered.")}
                  className="mt-4 rounded-xl border border-slate-200 dark:border-slate-800 py-2.5 px-4 text-xs font-bold text-slate-650 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors"
                >
                  Update Account Password
                </button>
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
      title={`Student Workspace: ${activeTab.toUpperCase()}`}
    >
      {renderTabContent()}

      {/* Certificate Modal Frame */}
      <AnimatePresence>
        {activeCertCourse && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl bg-white p-10 border border-slate-100 rounded-3xl shadow-2xl relative text-center text-slate-850"
            >
              {/* Star corner accents */}
              <div className="absolute top-4 left-4 text-amber-500/30">
                <Award className="h-10 w-10" />
              </div>
              <div className="absolute bottom-4 right-4 text-amber-500/30">
                <Award className="h-10 w-10" />
              </div>

              <div className="border-4 border-amber-500/20 p-6.5 rounded-2xl relative">
                <div className="text-xs uppercase font-extrabold tracking-widest text-amber-600 mb-4">
                  Certificate of Completion
                </div>

                <div className="font-serif text-3xl font-extrabold text-slate-900 mt-2">
                  Tarteel-ul-Quran Academy
                </div>
                <div className="text-[11px] font-sans font-semibold text-slate-400 uppercase tracking-widest mt-1">
                  Excellence in Quran Learning & Tajweed
                </div>

                <div className="my-8 space-y-2">
                  <p className="text-xs italic text-slate-500">This is to proudly certify that</p>
                  <p className="text-xl font-bold underline text-slate-900 decoration-amber-500 decoration-2">
                    {currentUser?.name || "Omar Farooq"}
                  </p>
                  <p className="text-xs italic text-slate-500">
                    has successfully studied, simulated, and completed the course
                  </p>
                  <p className="text-lg font-bold text-primary">{activeCertCourse.title}</p>
                  <p className="text-xs italic text-slate-500">with distinction and accuracy.</p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-6 mt-6">
                  <div className="text-left">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase">Authorized Instructor</span>
                    <span className="text-xs font-bold text-slate-900">{activeCertCourse.teacher}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase">Academy Registrar</span>
                    <span className="text-xs font-bold text-slate-900">Dr. Tariq Mahmood</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveCertCourse(null)}
                className="mt-6 rounded-xl bg-slate-900 hover:bg-primary px-8 py-3 text-xs font-bold text-white shadow-sm"
              >
                Close Certificate
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
