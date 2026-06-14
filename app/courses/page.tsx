"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { useGlobalState } from "@/components/StateContext";
import { Search, SlidersHorizontal, BookOpen, Clock, Award, CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function Courses() {
  const router = useRouter();
  const { courses, currentUser, registerStudent } = useGlobalState();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLevel, setSelectedLevel] = useState<"All" | "Beginner" | "Intermediate" | "Advanced">("All");
  const [enrolledCourse, setEnrolledCourse] = useState<string | null>(null);

  const filteredCourses = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLevel = selectedLevel === "All" || c.level === selectedLevel;
    return matchesSearch && matchesLevel;
  });

  const handleEnroll = (courseId: string, courseTitle: string) => {
    if (!currentUser) {
      router.push("/auth/login");
      return;
    }

    if (currentUser.role === "student") {
      registerStudent(currentUser.name, currentUser.email, courseId);
      setEnrolledCourse(courseTitle);
      setTimeout(() => setEnrolledCourse(null), 4000);
    } else {
      alert(`You are logged in as a ${currentUser.role}. Please log in as a Student to enroll.`);
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />

      <main className="relative flex-grow pb-20">
        <IslamicBackground />

        {/* Hero Banner */}
        <section className="relative pt-20 pb-12 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Academic Program Catalog
            </h1>
            <p className="text-base md:text-lg text-slate-500 max-w-xl mx-auto">
              Find the perfect curriculum to advance your Quran recitation, memorization, or classical Arabic syntax.
            </p>
          </div>
        </section>

        {/* Filters and search box */}
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card rounded-2xl p-5 border border-teal-500/5 shadow-sm space-y-4 md:space-y-0 md:flex md:items-center md:justify-between md:gap-4">
              {/* Search input */}
              <div className="relative flex-grow max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Noorani Qaida, Tajweed, Hifz..."
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                />
              </div>

              {/* Tabs for Levels */}
              <div className="flex flex-wrap gap-2">
                {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setSelectedLevel(level)}
                    className={`rounded-lg px-4 py-2.5 text-xs font-bold transition-all ${
                      selectedLevel === level
                        ? "bg-primary text-white shadow-sm"
                        : "bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-350 border border-slate-200 dark:border-slate-800"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Enrollment Feedback Banner */}
        {enrolledCourse && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-450 rounded-xl text-center font-bold text-sm"
            >
              🎉 Successfully registered for {enrolledCourse}! Navigate to your Student Dashboard to view assignments and class schedules.
            </motion.div>
          </div>
        )}

        {/* Courses grid */}
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredCourses.length === 0 ? (
              <div className="text-center py-20">
                <SlidersHorizontal className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300">No courses match your criteria</h3>
                <p className="text-xs text-slate-400 mt-1">Try resetting the level tabs or search query.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCourses.map((course, idx) => (
                  <motion.div
                    key={course.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="glass-card rounded-2xl overflow-hidden border border-teal-500/5 hover:border-primary/20 hover:shadow-lg transition-all flex flex-col justify-between"
                  >
                    <div className="p-6 text-left space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="px-3 py-1 rounded-full bg-secondary/15 text-[10px] font-bold text-amber-700 dark:text-amber-400">
                          {course.level}
                        </span>
                        <div className="flex items-center gap-1 text-slate-400 text-xs font-semibold">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{course.duration}</span>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                          {course.title}
                        </h3>
                        <span className="text-xs text-slate-450 font-medium">Instructor: {course.teacher}</span>
                      </div>

                      <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-4">
                        {course.description}
                      </p>

                      {/* Course inclusions details */}
                      <div className="space-y-2 border-t border-slate-100 dark:border-slate-800/80 pt-4 text-xs font-semibold text-slate-450">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          <span>1-on-1 Personalized Classes</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          <span>Flexible 24/7 Scheduler</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          <span>Scholastic Certification upon Completion</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-850 p-6 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/20">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Tuition Fees</span>
                        <span className="text-xl font-extrabold text-primary dark:text-primary-light">
                          {course.price}
                        </span>
                      </div>
                      <button
                        onClick={() => handleEnroll(course.id, course.title)}
                        className="rounded-full bg-primary hover:bg-primary-hover px-5.5 py-2.5 text-xs font-bold text-white shadow-md transition-colors"
                      >
                        Enroll Program
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
