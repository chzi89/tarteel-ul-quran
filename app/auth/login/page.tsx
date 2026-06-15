"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { useGlobalState, Role } from "@/components/StateContext";
import { LogIn, Mail, Lock, ShieldCheck, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function Login() {
  const router = useRouter();
  const { login, currentUser } = useGlobalState();
  const [selectedRole, setSelectedRole] = useState<Role>("student");
  const [email, setEmail] = useState("omar.farooq@academy.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");

  // Automatically update placeholder email based on role selection
  useEffect(() => {
    if (selectedRole === "student") {
      setEmail("omar.farooq@academy.com");
    } else if (selectedRole === "teacher") {
      setEmail("anas@tarteel.com");
    } else if (selectedRole === "admin") {
      setEmail("admin@tarteel.com");
    }
  }, [selectedRole]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please fill out all credentials.");
      return;
    }

    const success = await login(email, selectedRole);
    if (success) {
      router.push(`/dashboard/${selectedRole}`);
    } else {
      setError("Invalid credentials. Try our preset demo credentials.");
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
              <LogIn className="h-6 w-6 text-primary" />
              <span>Academy Login</span>
            </h1>
            <p className="text-xs text-slate-500">
              Access your digital e-learning dashboard and schedule planner.
            </p>
          </div>

          {/* Demo Info Indicator */}
          <div className="mb-6 p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl flex items-start gap-2 text-[11px] text-amber-700 dark:text-amber-400 font-semibold leading-relaxed">
            <Info className="h-4 w-4 `flex-shrink-0 text-amber-500 mt-0.5" />
            <span>Select a role to autofill mock account credentials for quick developer testing.</span>
          </div>

          {/* Role selector tab */}
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-805 rounded-xl mb-6">
            {(["student", "teacher", "admin"] as Role[]).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setSelectedRole(role)}
                className={`py-2 text-[11px] font-bold uppercase rounded-lg transition-all ${
                  selectedRole === role
                    ? "bg-primary text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/50 dark:hover:bg-slate-800/50"
                }`}
              >
                {role}
              </button>
            ))}
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-600 rounded-lg text-xs font-semibold text-center">
              {error}
            </div>
          )}

          {/* Login Form */}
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

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-500">Password</label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs font-bold text-primary hover:text-primary-hover"
                >
                  Forgot?
                </Link>
              </div>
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

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors mt-6"
            >
              <span>Log In as {selectedRole.toUpperCase()}</span>
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-8 text-center text-xs text-slate-500 border-t border-slate-100 dark:border-slate-800/80 pt-6">
            <span>Don&apos;t have an account? </span>
            <Link
              href="/auth/register"
              className="font-bold text-primary hover:text-primary-hover"
            >
              Enroll Now
            </Link>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
