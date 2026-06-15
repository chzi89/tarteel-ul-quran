"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { Lock, ArrowLeft, KeyRound, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function ResetPassword() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      router.push("/auth/login");
    }, 3000);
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
              <span>New Password</span>
            </h1>
            <p className="text-xs text-slate-500">
              Configure your new login credentials.
            </p>
          </div>

          {submitted ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-450 flex items-start gap-3 text-xs font-semibold leading-relaxed">
              <CheckCircle2 className="h-5 w-5 `flex-shrink-0 text-emerald-500 mt-0.5" />
              <span>
                Password updated successfully! Redirecting you back to the academy login page...
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-600 rounded-lg text-xs font-semibold text-center">
                  {error}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500">New Password</label>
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
                <label className="text-xs font-bold text-slate-500">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 pl-11 pr-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors mt-6"
              >
                <span>Update Password</span>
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
