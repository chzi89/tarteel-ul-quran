"use client";

import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { motion } from "framer-motion";
import { Compass, Eye, ShieldCheck, Award, Users, Globe2, BookOpen } from "lucide-react";

export default function About() {
  const achievements = [
    {
      title: "10,000+ Alumni",
      desc: "Graduates who have successfully completed Tajweed, Reading, and Hifz courses.",
      icon: Users,
    },
    {
      title: "Ijazah-holding Staff",
      desc: "Every single teacher holds traditional certification of transmission (Ijazah).",
      icon: Award,
    },
    {
      title: "Global Reach",
      desc: "Active student cohorts across the UK, USA, Canada, Australia, and 20+ other countries.",
      icon: Globe2,
    },
    {
      title: "Scholastic Rigor",
      desc: "Curriculums reviewable by external academic boards in Cairo and Riyadh.",
      icon: BookOpen,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />

      <main className="relative `flex-grow">
        <IslamicBackground />

        {/* Header Hero Banner */}
        <section className="relative pt-20 pb-16 md:pt-24 md:pb-20 text-center overflow-hidden">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/teacher.jpg"
              alt="Teacher hero background"
              className="object-cover w-full h-full opacity-70"
            />
            <div className="absolute inset-0 bg-slate-950/50" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white">
              About Our Academy
            </h1>
            <p className="text-base md:text-lg text-slate-200 max-w-xl mx-auto">
              Nurturing hearts and minds through traditional Quranic scholarship and modern educational technology.
            </p>
          </div>
        </section>

        {/* Academy Introduction */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="space-y-6 text-left"
              >
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  Excellence in Quran Learning & Tajweed
                </h2>
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                  Founded in 2018, **Tarteel-ul-Quran Academy** was born from a desire to bridge the gap between traditional Islamic learning centers and busy Muslims living in Western countries. 
                </p>
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                  We believe that reading the Quran is not simply about vocalizing letters; it is a sacred act of communication with the Creator that requires precision, understanding, and devotional connection. Our structured digital classroom brings this ancient transmission into the comfort of your home.
                </p>
                <div className="flex items-center gap-3 bg-primary/5 border border-primary/10 rounded-xl p-4 text-primary dark:text-primary-light">
                  <ShieldCheck className="h-6 w-6 `flex-shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold">
                    Authorized academic curriculums designed by graduates of Medina and Al-Azhar Universities.
                  </span>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl max-w-md mx-auto `aspect-[4/3]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/libarary.jpg"
                  alt="Islamic library research"
                  className="object-cover w-full h-full"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission and Vision Grid */}
        <section className="py-16 bg-slate-50/50 dark:bg-slate-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-card rounded-2xl p-8 border border-teal-500/5 text-left shadow-sm space-y-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Compass className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  To provide highly accessible, authentic, and high-fidelity one-on-one Quranic tuition to Muslims worldwide. We strive to instill confidence, love, and perfect articulation in the hearts of students of all ages through personalized, schedule-friendly curricula.
                </p>
              </motion.div>

              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="glass-card rounded-2xl p-8 border border-teal-500/5 text-left shadow-sm space-y-4"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <Eye className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Our Vision</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  To become the global standard for digital Islamic e-learning, where technological innovation meets traditional scholarship. We envision a future where every household has convenient access to certified guides who can ignite a lifelong relationship with the words of Allah.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Teaching Team */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2 items-center">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/teacher.jpg"
                  alt="Our teachers"
                  className="object-cover object-center w-full h-full `min-h-[420px]"
                />
              </div>

              <div className="space-y-6 text-left">
                <span className="text-xs font-bold text-secondary uppercase tracking-widest">
                  Meet Our Teachers
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                  Our Expert Instruction Team
                </h2>
                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed">
                  Each teacher brings deep Qur’anic expertise, personalized guidance, and a warm approach to help you learn Tajweed, recitation, and memorization.
                </p>
              </div>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/70 p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/umer.jpeg"
                    alt="Umar Abdullah"
                    className="object-cover h-full w-full `min-h-[80px]"
                  />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Umar Abdullah</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Senior Tajweed Instructor
                </p>
               < span className="text-xs text-primary font-semibold mt-1">Hifz & Tajweed Specialist</span>
                <h3>Coo,Founder</h3>
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/70 p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/teacher.jpg"
                    alt="Umar Farooq"
                    className="object-cover h-full w-full"
                  />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Umar Farooq</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Quran Reading Specialist</p>
              </div>

              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-950/70 p-6 text-center shadow-sm">
                <div className="mx-auto mb-4 h-20 w-20 overflow-hidden rounded-full bg-slate-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/teacher.jpg"
                    alt="Sumama"
                    className="object-cover h-full w-full"
                  />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Sumama</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">Hifz & Tajweed Mentor</p>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Message */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-card rounded-3xl p-8 md:p-12 border border-teal-500/5 shadow-md text-left">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
                <div className="flex flex-col items-center text-center">
                  <div className="h-32 w-32 rounded-full overflow-hidden border-2 border-secondary mb-4 shadow-md">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/founder.jpeg"
                      alt="Founder"
                      className="object-cover object-top h-full w-full"
                    />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">Zaki Ur Rehman</h4>
                  <p className="text-xs text-primary font-semibold">Founder & Chairman</p>
                  <p className="text-[10px] text-slate-400 mt-1">Medina University Graduate</p>
                </div>
                


                <div className="lg:col-span-2 space-y-5">
                  <span className="text-xs font-bold text-secondary uppercase tracking-widest">
                    A Message From Our Founder
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    &quot;Connecting Souls to the Divine Recitation&quot;
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed italic">
                    &quot;Assalamu Alaikum Wa Rahmatullah,&quot;
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                    &quot;When we started Tarteel-ul-Quran Academy, our focus was to remove the geographical and logistical barriers to learning the Book of Allah. Correct Tajweed recitation is a trust passed down from generation to generation, and online classrooms should not dilute that authenticity. We are committed to maintaining the highest standard of scholastic selection, providing teachers who can cultivate beautiful recitation and deep understanding for you and your children &quot;
                  </p>
                  <div className="pt-2">
                    {/* Mock signature style text */}
                    <span className="font-serif text-lg text-primary dark:text-primary-light font-bold">
                      Zaki Ur Rehman, 
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Academic Achievements */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold text-secondary">Our Academic Milestones</h2>
              <p className="text-sm text-slate-350 max-w-xl mx-auto">
                Built on trust and credentialed excellence, we are proud of our milestones in e-learning service.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((ach, idx) => {
                const IconComponent = ach.icon;
                return (
                  <motion.div
                    key={ach.title}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="p-6 bg-slate-800/40 rounded-2xl border border-slate-700/35 text-center flex flex-col items-center space-y-3.5"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                      <IconComponent className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">{ach.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{ach.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
