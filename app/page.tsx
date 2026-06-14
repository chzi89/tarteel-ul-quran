"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { useGlobalState } from "@/components/StateContext";
import { motion } from "framer-motion";
import { 
  Award, 
  Calendar, 
  Users, 
  Clock, 
  BookOpen, 
  Activity, 
  ChevronDown, 
  ArrowRight, 
  CheckCircle2, 
  PhoneCall, 
  Sparkles,
  Play
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const { courses, currentUser, registerStudent } = useGlobalState();
  const [enrolledCourseId, setEnrolledCourseId] = useState<string | null>(null);

  // FAQ State
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "How do the online Quran classes work?",
      a: "Classes are held one-on-one via video conference software (Zoom/Skype/Teams). You can see and hear your teacher in real time, view shared screens of the Quran, and use our interactive dashboard to practice recitation rules.",
    },
    {
      q: "Are the teachers certified?",
      a: "Yes, 100% of our teachers hold authentic certificates (Ijazah) and are graduates of leading Islamic institutions like Al-Azhar University. They go through rigorous testing and background checks.",
    },
    {
      q: "Can I choose my own schedule?",
      a: "Absolutely! Our academy operates 24/7. During registration, you can choose the hours and days that best fit your lifestyle, and we will match you with an expert teacher in that time zone.",
    },
    {
      q: "Is there a free trial class?",
      a: "Yes, we offer a 30-minute free trial class with no commitment. This session serves to assess your current level, discuss your goals, and let you experience our teaching style.",
    },
    {
      q: "What is the fee structure?",
      a: "We have flexible monthly subscription plans starting from $35/month, depending on the course selection and the number of classes per week. There are no hidden setup fees or contracts.",
    },
  ];

  const handleEnroll = (courseId: string, courseTitle: string) => {
    if (!currentUser) {
      router.push("/auth/login");
      return;
    }

    if (currentUser.role === "student") {
      registerStudent(currentUser.name, currentUser.email, courseId);
      setEnrolledCourseId(courseTitle);
      setTimeout(() => setEnrolledCourseId(null), 4000);
    } else {
      alert(`You are logged in as a ${currentUser.role}. Please log in as a Student to enroll.`);
    }
  };

  const whyChooseUs = [
    {
      title: "Certified Quran Teachers",
      desc: "Scholars holding traditional Ijazah and Al-Azhar degrees.",
      icon: Award,
    },
    {
      title: "One-on-One Classes",
      desc: "100% focused personal attention matching your speed.",
      icon: Users,
    },
    {
      title: "Flexible Schedule",
      desc: "Choose dates and hours that fit your family schedule.",
      icon: Calendar,
    },
    {
      title: "Progress Tracking",
      desc: "Weekly reviews and dashboard statistics updated in real-time.",
      icon: Activity,
    },
    {
      title: "Attendance Reports",
      desc: "Track exact timestamps, absences, and download PDF sheets.",
      icon: Clock,
    },
    {
      title: "Recognized Certificates",
      desc: "Earn graduation credentials signed by Islamic scholars.",
      icon: CheckCircle2,
    },
  ];

  const stats = [
    { value: "10,000+", label: "Active Students" },
    { value: "50+", label: "Certified Scholars" },
    { value: "25+", label: "Countries Served" },
    { value: "100%", label: "Online Live Classes" },
  ];

  const teachersList = [
    {
      name: "Qari Muhammad Anas",
      role: "Senior Instructor",
      qualification: "B.A. Quranic Sciences, Al-Azhar",
      experience: "8 Years Teaching",
      specialization: "Noorani Qaida & Tajweed phonics",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
    },
    {
      name: "Ustadha Fatima Al-Zahra",
      role: "Female Recitation Lead",
      qualification: "Ijazah in Ten Recitations, Riyadh",
      experience: "6 Years Teaching",
      specialization: "Hifz & Tajweed rules for sisters",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150",
    },
    {
      name: "Sheikh Abdullah Noman",
      role: "Director of Studies",
      qualification: "Ph.D. Islamic Theology, Medina Univ.",
      experience: "15 Years Teaching",
      specialization: "Tafseer, Fiqh & Advanced Quran Hifz",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
    },
  ];

  const testimonials = [
    {
      quote: "The quality of teaching here is unmatched. My teacher is patient and explains the intricacies of Tajweed so clearly. Alhamdulilah, my recitation has improved significantly in just three months.",
      author: "Omar Farooq",
      location: "United Kingdom",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      quote: "Finding a platform that offers such high caliber scholars online was a blessing. The interactive classes make it feel like we are in the same room. Truly a premium experience.",
      author: "Sara Malik",
      location: "Canada",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100",
    },
    {
      quote: "I enrolled my children in the Hifz program and I am amazed by their progress. The teachers are so encouraging and the structured approach makes memorization easy for them.",
      author: "Ahmed Hassan",
      location: "United States",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100&h=100",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />

      <main className="relative flex-grow">
        <IslamicBackground />

        {/* Hero Section */}
        <section className="relative pt-20 pb-24 md:pt-28 md:pb-36 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Text Area */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6 text-left"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary dark:text-primary-light">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Premium Islamic E-Learning Platform</span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
                  Learn Quran with <br />
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Expert Teachers
                  </span>{" "}
                  Worldwide
                </h1>

                <p className="text-base sm:text-lg text-slate-600 dark:text-slate-350 max-w-xl">
                  Master Quran Reading, Tajweed, Hifz, and Islamic Studies through live, personalized one-on-one online classes.
                </p>

                {/* Hero Actions */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/auth/register"
                    className="flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover px-8 py-4 text-sm font-semibold text-white shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95"
                  >
                    <span>Enroll Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>

                  <a
                    href="#faq"
                    className="flex items-center gap-2 rounded-full border border-teal-850/20 bg-white/40 dark:bg-slate-900/40 backdrop-blur px-8 py-4 text-sm font-semibold hover:bg-white/60 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <Play className="h-4 w-4 fill-primary text-primary" />
                    <span>Free Trial Class</span>
                  </a>
                </div>
              </motion.div>

              {/* Graphical / Visual Area */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative flex justify-center"
              >
                {/* Floating gold ring */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-secondary/15 animate-spin-slow pointer-events-none" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[22rem] rounded-full border border-dashed border-primary/10 animate-spin-slow pointer-events-none" />

                <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-2xl w-full max-w-md aspect-[4/3] bg-teal-900/20 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=600"
                    alt="Online Quran Student learning Tajweed"
                    className="object-cover w-full h-full opacity-90 transition-transform duration-700 hover:scale-105"
                  />
                  {/* Overlay badge with Glassmorphic Arabic calligraphy style */}
                  <div className="absolute bottom-4 left-4 right-4 glass-card rounded-2xl p-4 border border-white/20 text-left">
                    <div className="text-xs font-semibold text-secondary uppercase tracking-widest">
                      Live Academy Session
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                      1-on-1 Interactive Tajweed Rectification
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Dynamic Stats Grid */}
        <section className="relative border-y border-teal-500/10 bg-slate-550/5 dark:bg-slate-900/40 backdrop-blur-sm py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center space-y-1"
                >
                  <span className="text-3xl sm:text-4xl font-extrabold text-primary dark:text-primary-light">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Why Choose Our Academy?
              </h2>
              <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
                Discover the features that make our online portal a world-class environment for spiritual and linguistic study.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {whyChooseUs.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.05 }}
                    className="glass-card rounded-2xl p-6.5 text-left border border-teal-500/5 hover:-translate-y-1.5 transition-all duration-300 group shadow-md"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 mb-5">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Courses Catalog Section */}
        <section id="courses" className="py-20 md:py-24 bg-slate-50/50 dark:bg-slate-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Explore Our Courses
              </h2>
              <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
                No matter your age or starting level, our certified Quran mentors will guide you step by step.
              </p>
            </div>

            {enrolledCourseId && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-450 rounded-xl text-center font-semibold text-sm max-w-lg mx-auto"
              >
                🎉 Successfully enrolled in {enrolledCourseId}! Check your Student Dashboard.
              </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map((course, idx) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-card rounded-2xl overflow-hidden border border-teal-500/5 hover:border-primary/20 transition-all hover:shadow-xl flex flex-col justify-between"
                >
                  <div className="p-6 text-left">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-0.5 rounded-full bg-secondary/15 text-[11px] font-bold text-amber-700 dark:text-amber-400">
                        {course.level}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">{course.duration}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 font-semibold">Teacher: {course.teacher}</p>

                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 line-clamp-3 leading-relaxed">
                      {course.description}
                    </p>
                  </div>

                  <div className="border-t border-slate-100 dark:border-slate-800 p-6 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/20">
                    <span className="text-lg font-extrabold text-primary dark:text-primary-light">
                      {course.price}
                    </span>
                    <button
                      onClick={() => handleEnroll(course.id, course.title)}
                      className="rounded-full bg-primary hover:bg-primary-hover px-5 py-2 text-xs font-semibold text-white shadow-md transition-colors"
                    >
                      Enroll Now
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Scholars Showcase */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Meet Our Scholar Team
              </h2>
              <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
                Learn from respected scholars, native Arab speakers with years of teaching experience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {teachersList.map((teacher, idx) => (
                <motion.div
                  key={teacher.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-6.5 text-center flex flex-col items-center border border-teal-500/5"
                >
                  <div className="h-24 w-24 rounded-full overflow-hidden border-2 border-secondary mb-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={teacher.avatar}
                      alt={teacher.name}
                      className="object-cover h-full w-full"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {teacher.name}
                  </h3>
                  <p className="text-xs font-semibold text-primary dark:text-primary-light mt-0.5">
                    {teacher.role}
                  </p>
                  <div className="text-xs text-slate-400 font-semibold mt-2.5 border-t border-slate-100 dark:border-slate-800 pt-2.5 w-full">
                    {teacher.qualification}
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                    {teacher.experience} • {teacher.specialization}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Student Testimonials */}
        <section className="py-20 md:py-24 bg-teal-900/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Success Stories from Our Students
              </h2>
              <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
                Read how our academy has touched the hearts and homes of families worldwide.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testi, idx) => (
                <motion.div
                  key={testi.author}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card rounded-2xl p-6.5 text-left border border-teal-500/5 shadow-md flex flex-col justify-between"
                >
                  <p className="text-sm text-slate-600 dark:text-slate-350 italic leading-relaxed">
                    &ldquo;{testi.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 mt-6 pt-4 border-t border-slate-150 dark:border-slate-850">
                    <div className="h-10 w-10 rounded-full overflow-hidden border border-secondary">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={testi.avatar} alt={testi.author} className="h-full w-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                        {testi.author}
                      </h4>
                      <p className="text-[10px] text-slate-450 font-semibold">{testi.location}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-14">
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-500">
                Have questions about billing, schedule flexibility, or trial setups?
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="glass-card rounded-xl overflow-hidden border border-teal-500/5 transition-all shadow-sm"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-6 py-4.5 text-left text-sm font-semibold text-slate-900 dark:text-white hover:text-primary transition-colors focus:outline-none"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform duration-350 ${
                          isOpen ? "rotate-180 text-primary" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-5 border-t border-slate-100 dark:border-slate-800/60 pt-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="relative py-20 bg-slate-900 text-white overflow-hidden text-center">
          <div className="absolute inset-0 opacity-10 bg-grid-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-secondary">
              Nurturing Hearts Through Quranic Knowledge
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Book your 100% free online trial class today. Our mentors will evaluate your current level and prepare a personalized timeline.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="flex items-center gap-2 rounded-full bg-secondary hover:bg-secondary-hover px-8 py-3.5 text-sm font-bold text-slate-950 shadow-lg transition-transform hover:scale-[1.02] active:scale-95"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Book Free Assessment Class</span>
              </Link>
              <Link
                href="/courses"
                className="rounded-full border border-white/20 bg-white/5 hover:bg-white/10 px-8 py-3.5 text-sm font-semibold transition-colors"
              >
                View Curriculums
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
