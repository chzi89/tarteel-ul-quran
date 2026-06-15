"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { Mail, ArrowLeft, KeyRound, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />

      <main className="relative `flex-grow flex items-center justify-center py-16 px-4">
        <IslamicBackground />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md glass-card rounded-3xl p-8 border border-teal-500/5 shadow-2xl text-left"
        >
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center justify-center gap-2">
              <KeyRound className="h-6 w-6 text-primary" />
              <span>Reset Password</span>
            </h1>
            <p className="text-xs text-slate-500">
              Provide your email to receive a secure login key.
            </p>
          </div>

          {submitted ? (
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-450 flex items-start gap-3 text-xs font-semibold leading-relaxed">
                <CheckCircle2 className="h-5 w-5 `flex-shrink-0 text-emerald-500 mt-0.5" />
                <span>
                  A password reset link has been dispatched to **{email}**. Please click the link inside to configure a new password (demo routing: use the button below to simulate link click).
                </span>
              </div>

              <Link
                href="/auth/reset-password"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3 text-sm font-semibold text-white shadow-md transition-colors"
              >
                <span>Simulate Link Click</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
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

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors mt-6"
              >
                <span>Send Reset Link</span>
              </button>
            </form>
          )}

          {/* Back Link */}
          <div className="mt-8 text-center text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800/80 pt-6">
            <Link
              href="/auth/login"
              className="font-bold text-slate-650 hover:text-primary flex items-center justify-center gap-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Login</span>
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
