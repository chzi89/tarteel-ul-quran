import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";

export default function TermsOfService() {
  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="relative `flex-grow py-20">
        <IslamicBackground />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/80 p-10 shadow-xl">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">Terms of Service</h1>
            <p className="mb-4 text-slate-600 dark:text-slate-300 leading-relaxed">
              Welcome to Tarteel-ul-Quran Academy. These terms explain how you may use this online learning platform.
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Use of the platform</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              You may browse courses, register for classes, and access dashboard features. All access is subject to your chosen role and account status.
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Mock/demo data</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              This project is currently a demo and stores most user/course data locally in the browser. It is not a full production backend.
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">User responsibility</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Users should not provide real sensitive information in this demo. For a live system, implement secure authentication, encryption, and data protection policies.
            </p>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mt-8 mb-3">Disclaimer</h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              The academy is a concept/demo project. It does not guarantee real enrollment or certification unless connected to a proper backend and verified staff network.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
