"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useGlobalState } from "@/components/StateContext";
import { 
  Users, 
  CalendarDays, 
  FileSignature, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  GraduationCap,
  Calendar,
  CheckCircle,
  XCircle,
  Plus,
  Upload,
  UserCheck,
  Award,
  Video
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function TeacherDashboard() {
  const { 
    students, 
    courses, 
    assignments, 
    markAttendance, 
    addAssignment, 
    gradeAssignment,
    setAssignments
  } = useGlobalState();

  const [activeTab, setActiveTab] = useState("overview");

  // Selection state for Mark Attendance
  const [selectedDate, setSelectedDate] = useState("2026-06-14");
  const [attendanceSuccess, setAttendanceSuccess] = useState(false);

  // Assignment Creation Form State
  const [newAsgTitle, setNewAsgTitle] = useState("");
  const [newAsgCourse, setNewAsgCourse] = useState("tajweed-course");
  const [newAsgDueDate, setNewAsgDueDate] = useState("2026-06-25");
  const [asgSuccess, setAsgSuccess] = useState(false);

  // Lesson Notes Upload State
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonCourse, setLessonCourse] = useState("tajweed-course");
  const [lessonFile, setLessonFile] = useState("");
  const [notesSuccess, setNotesSuccess] = useState(false);

  // Class Scheduler Form State
  const [schedCourse, setSchedCourse] = useState("tajweed-course");
  const [schedDate, setSchedDate] = useState("2026-06-15");
  const [schedTime, setSchedTime] = useState("16:00");
  const [schedLink, setSchedLink] = useState("https://zoom.us/j/987654321");
  const [schedSuccess, setSchedSuccess] = useState(false);

  // Grading State
  const [selectedAsgId, setSelectedAsgId] = useState<string | null>(null);
  const [selectedGrade, setSelectedGrade] = useState("A+");

  const sidebarItems = [
    { label: "Overview", icon: GraduationCap, id: "overview" },
    { label: "Manage Students", icon: Users, id: "students" },
    { label: "Mark Attendance", icon: CalendarDays, id: "attendance" },
    { label: "Create Assignment", icon: FileSignature, id: "assignments" },
    { label: "Upload Notes", icon: BookOpen, id: "notes" },
    { label: "Schedule Classes", icon: Clock, id: "schedule" },
    { label: "Grading Center", icon: Award, id: "grading" },
  ];

  // Quick stats calculations
  const totalStudents = students.length;
  const pendingGrading = assignments.filter(a => a.status === "submitted").length;

  const handleMarkSingleAttendance = (studentId: string, status: "present" | "absent") => {
    markAttendance(studentId, selectedDate, status);
    setAttendanceSuccess(true);
    setTimeout(() => setAttendanceSuccess(false), 2500);
  };

  const handleCreateAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAsgTitle.trim()) return;

    addAssignment(newAsgCourse, newAsgTitle, newAsgDueDate);
    setNewAsgTitle("");
    setAsgSuccess(true);
    confetti({
      particleCount: 50,
      spread: 60,
    });
    setTimeout(() => setAsgSuccess(false), 3000);
  };

  const handleUploadNotesSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonTitle.trim() || !lessonFile.trim()) return;

    setNotesSuccess(true);
    setLessonTitle("");
    setLessonFile("");
    setTimeout(() => setNotesSuccess(false), 3000);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSchedSuccess(true);
    setTimeout(() => setSchedSuccess(false), 3000);
  };

  const handleGradeSubmit = (asgId: string) => {
    gradeAssignment(asgId, selectedGrade);
    setSelectedAsgId(null);
    confetti({
      particleCount: 40,
      spread: 50,
    });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-8 text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Total students widget */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">My Students</span>
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Users className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{totalStudents}</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">Enrolled</span>
                </div>
              </div>

              {/* Class Hours completed widget */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Class Sessions</span>
                  <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
                    <Clock className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">124</span>
                  <span className="text-[10px] text-slate-400 font-semibold">Hours taught</span>
                </div>
              </div>

              {/* Pending Grading widget */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">To Grade</span>
                  <div className="p-2 bg-amber-500/10 rounded-lg text-amber-600">
                    <Award className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">{pendingGrading}</span>
                  <span className="text-[10px] text-amber-600 font-semibold">Submissions</span>
                </div>
              </div>

              {/* Rating score widget */}
              <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase">Instructor Rating</span>
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
                    <TrendingUp className="h-4 w-4" />
                  </div>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-2xl font-extrabold text-slate-900 dark:text-white">4.95/5</span>
                  <span className="text-[10px] text-emerald-500 font-semibold">Top Tier</span>
                </div>
              </div>
            </div>

            {/* Quick Actions and Roster overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 glass-card rounded-2xl p-6.5 border border-teal-500/5 shadow-sm space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
                  <h3 className="font-bold text-slate-900 dark:text-white">Recent Student Performance</h3>
                  <button onClick={() => setActiveTab("students")} className="text-xs font-bold text-primary hover:underline">
                    Manage All
                  </button>
                </div>

                <div className="space-y-4">
                  {students.map((student) => (
                    <div
                      key={student.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-3.5 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-850 rounded-xl gap-4"
                    >
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{student.name}</span>
                        <p className="text-[10px] text-slate-450">{student.email}</p>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase block font-semibold">Courses Enrolled</span>
                          <span className="text-xs font-bold text-slate-900 dark:text-slate-150">
                            {student.enrolledCourses.length}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] text-slate-400 uppercase block font-semibold">Avg Progress</span>
                          <span className="text-xs font-bold text-primary">
                            {Math.round(
                              Object.values(student.progress).reduce((acc, curr) => acc + curr, 0) /
                                (Object.keys(student.progress).length || 1)
                            )}%
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Classroom quick link panel */}
              <div className="glass-card rounded-2xl p-6 border border-teal-500/5 shadow-sm space-y-5">
                <h3 className="font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800/80 pb-3">
                  Quick Session Launch
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Start your scheduled Zoom virtual recitation room. Students enrolled in your class will see the active button on their dashboards instantly.
                </p>
                <div className="pt-2">
                  <a
                    href="https://zoom.us"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-xs font-bold text-white shadow-md"
                  >
                    <Video className="h-4 w-4" />
                    <span>Launch Zoom Room 4</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        );

      case "students":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Active Student Roster</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {students.map((student) => (
                <div key={student.id} className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3">
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-white">{student.name}</h4>
                      <span className="text-[10px] text-slate-450">{student.email}</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-[9px] font-bold text-emerald-600">
                      {student.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Program Progress
                    </span>
                    {student.enrolledCourses.map((cId) => {
                      const match = courses.find((c) => c.id === cId);
                      const progressVal = student.progress[cId] || 0;
                      if (!match) return null;
                      return (
                        <div key={cId} className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="font-semibold text-slate-650">{match.title}</span>
                            <span className="font-bold text-primary">{progressVal}%</span>
                          </div>
                          <div className="w-full bg-slate-150 dark:bg-slate-800 rounded-full h-1 overflow-hidden">
                            <div className="bg-primary h-full rounded-full" style={{ width: `${progressVal}%` }} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case "attendance":
        return (
          <div className="space-y-6 text-left">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-105 dark:border-slate-850 pb-4 gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Mark Live Student Attendance</h3>
                <p className="text-xs text-slate-450">Select date and log presence/absence tags for your students.</p>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-slate-400 block uppercase">Log Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="rounded-xl bg-white dark:bg-slate-900 px-3.5 py-2 text-xs focus:outline-none border border-slate-200 dark:border-slate-800"
                />
              </div>
            </div>

            {attendanceSuccess && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 rounded-xl text-center text-xs font-semibold"
              >
                ✓ Student attendance logged successfully! Check the student dashboard view.
              </motion.div>
            )}

            <div className="glass-card rounded-2xl overflow-hidden border border-teal-500/5 shadow-sm">
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {students.map((student) => {
                  const status = student.attendance?.[selectedDate];
                  return (
                    <div
                      key={student.id}
                      className="p-4.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                    >
                      <div>
                        <span className="text-sm font-bold text-slate-900 dark:text-white">{student.name}</span>
                        <p className="text-[10px] text-slate-400">{student.email}</p>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => handleMarkSingleAttendance(student.id, "present")}
                          className={`rounded-xl px-4 py-2 text-xs font-bold flex items-center gap-1.5 transition-all ${
                            status === "present"
                              ? "bg-emerald-500 text-white shadow-sm"
                              : "border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-850"
                          }`}
                        >
                          <CheckCircle className="h-4 w-4" />
                          <span>Present</span>
                        </button>
                        <button
                          onClick={() => handleMarkSingleAttendance(student.id, "absent")}
                          className={`rounded-xl px-4 py-2 text-xs font-bold flex items-center gap-1.5 transition-all ${
                            status === "absent"
                              ? "bg-red-500 text-white shadow-sm"
                              : "border border-slate-200 text-slate-500 hover:bg-slate-50 dark:border-slate-850"
                          }`}
                        >
                          <XCircle className="h-4 w-4" />
                          <span>Absent</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        );

      case "assignments":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Create Course Assignment</h3>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-3xl p-8 border border-teal-500/5 shadow-md max-w-xl"
            >
              {asgSuccess && (
                <div className="mb-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-450 font-semibold text-xs text-center animate-bounce">
                  🎉 Assignment added successfully and student notifications triggered!
                </div>
              )}

              <form onSubmit={handleCreateAssignmentSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Assignment Title</label>
                  <input
                    type="text"
                    required
                    value={newAsgTitle}
                    onChange={(e) => setNewAsgTitle(e.target.value)}
                    placeholder="e.g. Surah An-Naba Recitation Assessment"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Target Course Program</label>
                    <select
                      value={newAsgCourse}
                      onChange={(e) => setNewAsgCourse(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                    >
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Due Date</label>
                    <input
                      type="date"
                      required
                      value={newAsgDueDate}
                      onChange={(e) => setNewAsgDueDate(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-xs font-bold text-white shadow-sm transition-colors mt-4"
                >
                  <Plus className="h-4 w-4" />
                  <span>Assign Tasks to Course</span>
                </button>
              </form>
            </motion.div>
          </div>
        );

      case "notes":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Upload Lesson Notes & Audio</h3>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-3xl p-8 border border-teal-500/5 shadow-md max-w-xl animate-float-none"
            >
              {notesSuccess && (
                <div className="mb-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-450 font-semibold text-xs text-center">
                  ✓ Lesson note resources uploaded successfully!
                </div>
              )}

              <form onSubmit={handleUploadNotesSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Lesson Name / Topic</label>
                  <input
                    type="text"
                    required
                    value={lessonTitle}
                    onChange={(e) => setLessonTitle(e.target.value)}
                    placeholder="e.g. Chapter 4: Rules of Noon Sakin"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Target Course</label>
                  <select
                    value={lessonCourse}
                    onChange={(e) => setLessonCourse(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                  >
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Note Resource File (.pdf, .mp3)</label>
                  <input
                    type="text"
                    required
                    value={lessonFile}
                    onChange={(e) => setLessonFile(e.target.value)}
                    placeholder="e.g. rules_noon_sakin_sheet.pdf"
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-xs font-bold text-white shadow-sm mt-4"
                >
                  <Upload className="h-4 w-4" />
                  <span>Upload Resource</span>
                </button>
              </form>
            </motion.div>
          </div>
        );

      case "schedule":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Schedule Live Class</h3>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-3xl p-8 border border-teal-500/5 shadow-md max-w-xl"
            >
              {schedSuccess && (
                <div className="mb-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-450 font-semibold text-xs text-center">
                  ✓ New session schedule published and student links updated!
                </div>
              )}

              <form onSubmit={handleScheduleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Course Program</label>
                  <select
                    value={schedCourse}
                    onChange={(e) => setSchedCourse(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                  >
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>
                        {course.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Session Date</label>
                    <input
                      type="date"
                      required
                      value={schedDate}
                      onChange={(e) => setSchedDate(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Start Time</label>
                    <input
                      type="time"
                      required
                      value={schedTime}
                      onChange={(e) => setSchedTime(e.target.value)}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Zoom Link</label>
                  <input
                    type="url"
                    required
                    value={schedLink}
                    onChange={(e) => setSchedLink(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-xs font-bold text-white shadow-sm mt-4"
                >
                  <Clock className="h-4 w-4" />
                  <span>Publish Class Schedule</span>
                </button>
              </form>
            </motion.div>
          </div>
        );

      case "grading":
        return (
          <div className="space-y-6 text-left">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">Grading Center</h3>
            <p className="text-xs text-slate-500">Evaluate and grade student audio and file submissions.</p>

            <div className="space-y-4">
              {assignments.filter(a => a.status === "submitted").length === 0 ? (
                <div className="text-center py-16 text-slate-400 text-xs font-semibold">
                  No submissions pending grading.
                </div>
              ) : (
                assignments
                  .filter((a) => a.status === "submitted")
                  .map((asg) => (
                    <div
                      key={asg.id}
                      className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <span className="text-[10px] font-bold text-slate-450 uppercase">{asg.courseName}</span>
                        <h4 className="text-base font-bold text-slate-900 dark:text-white">{asg.title}</h4>
                        <span className="text-xs text-slate-400 font-semibold block">
                          File: <span className="underline text-primary">{asg.submittedFile}</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setSelectedAsgId(asg.id)}
                          className="rounded-xl bg-primary hover:bg-primary-hover px-5 py-2.5 text-xs font-bold text-white shadow-sm"
                        >
                          Grade Submission
                        </button>
                      </div>
                    </div>
                  ))
              )}
            </div>

            {/* Grading dialog overlay */}
            <AnimatePresence>
              {selectedAsgId && (
                <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.95, opacity: 0 }}
                    className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6.5 shadow-2xl text-left"
                  >
                    <h3 className="text-lg font-bold text-slate-950 dark:text-white mb-2">Grade Assignment</h3>
                    <p className="text-xs text-slate-500 mb-4">
                      Select grade scorecard for the student's recitation submission.
                    </p>

                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-550">Select Grade</label>
                        <select
                          value={selectedGrade}
                          onChange={(e) => setSelectedGrade(e.target.value)}
                          className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 appearance-none"
                        >
                          <option value="A+">A+ (Perfect Recitation)</option>
                          <option value="A">A (Excellent, minor stops)</option>
                          <option value="B+">B+ (Good Tajweed)</option>
                          <option value="B">B (Needs Practice)</option>
                          <option value="C">C (Articulation review required)</option>
                        </select>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <button
                          onClick={() => setSelectedAsgId(null)}
                          className="flex-1 rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-355"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => handleGradeSubmit(selectedAsgId)}
                          className="flex-1 rounded-xl bg-primary hover:bg-primary-hover py-2.5 text-xs font-bold text-white shadow-sm"
                        >
                          Submit Score card
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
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
      title={`Teacher Workspace: ${activeTab.toUpperCase()}`}
    >
      {renderTabContent()}
    </DashboardLayout>
  );
}
