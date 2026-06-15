import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="relative `flex-grow py-20">
        <IslamicBackground />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/80 p-10 shadow-xl">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Privacy Policy</h1>
            <p className="mb-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              At Tarteel-ul-Quran Academy, we respect your privacy and are committed to protecting the personal information you share with us.
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">What information we collect</h2>
            <ul className="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300">
              <li>Name and email address for enrollment and login.</li>
              <li>Course enrollment selections and progress details.</li>
              <li>Attendance records and assignment completion data.</li>
            </ul>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">How we store it</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              This demo now stores user session data and academy information on a backend server using secure cookies and MongoDB persistence instead of browser <code>localStorage</code>. In a production system, data should also be encrypted and protected with access controls.
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">How we use it</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We use collected data to personalize your learning experience, manage course registration, track attendance, and provide notifications about classes and assignments.
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">No third-party sharing</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              In this demo app, user data is not shared with external services. For a real service, you should include information about any third-party service providers and how they handle data.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
