"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useGlobalState, Role } from "./StateContext";
import { Menu, X, ShieldAlert, GraduationCap, User, LogOut, ChevronDown, BookOpen } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { currentUser, login, logout } = useGlobalState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoDropdownOpen, setDemoDropdownOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Contact", href: "/contact" },
  ];

  const handleDemoSwitch = async (role: Role) => {
    let email = "";
    if (role === "student") email = "omar.farooq@academy.com";
    else if (role === "teacher") email = "anas@tarteel.com";
    else if (role === "admin") email = "admin@tarteel.com";

    const success = await login(email, role);
    setDemoDropdownOpen(false);
    if (success) {
      router.push(`/dashboard/${role}`);
    }
  };

  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-teal-800/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-primary shadow-md shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
              <svg viewBox="0 0 100 100" className="h-7 w-7 fill-white">
                <path d="M50 5 L63 35 L95 38 L70 60 L78 92 L50 75 L22 92 L30 60 L5 38 L37 35 Z" />
              </svg>
              {/* Inner details to represent Quran pages */}
              <div className="absolute inset-2 border border-white/20 rounded-lg" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                Tarteel-ul-Quran
              </span>
              <span className="text-[10px] font-medium tracking-wide text-secondary uppercase -mt-1 font-sans">
                Academy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  isActive(item.href)
                    ? "text-primary dark:text-primary-light font-semibold"
                    : "text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {item.name}
                {isActive(item.href) && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 `h-[2px] w-full bg-primary"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* User Controls and Demo Switcher */}
          <div className="hidden md:flex items-center gap-4">
            {/* Demo Role Switcher Badge */}
            <div className="relative">
              <button
                onClick={() => setDemoDropdownOpen(!demoDropdownOpen)}
                className="flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3.5 py-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:bg-amber-500/20 transition-all border border-amber-500/20"
              >
                <ShieldAlert className="h-3.5 w-3.5" />
                <span>Demo Switcher</span>
                <ChevronDown className={`h-3 w-3 transition-transform ${demoDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {demoDropdownOpen && (
                  <>
                    {/* Backdrop for closing */}
                    <div className="fixed inset-0 z-10" onClick={() => setDemoDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 z-20 w-48 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-1.5 shadow-xl"
                    >
                      <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                        Choose Role
                      </div>
                      <button
                        onClick={() => handleDemoSwitch("student")}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850"
                      >
                        <User className="h-4 w-4 text-emerald-600" />
                        <span>Student View</span>
                      </button>
                      <button
                        onClick={() => handleDemoSwitch("teacher")}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850"
                      >
                        <GraduationCap className="h-4 w-4 text-primary" />
                        <span>Teacher View</span>
                      </button>
                      <button
                        onClick={() => handleDemoSwitch("admin")}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850"
                      >
                        <ShieldAlert className="h-4 w-4 text-amber-500" />
                        <span>Admin View</span>
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Authenticated State */}
            {currentUser ? (
              <div className="flex items-center gap-3">
                <Link
                  href={`/dashboard/${currentUser.role}`}
                  className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4.5 py-2 text-sm font-semibold text-primary hover:bg-primary/10 transition-colors"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={logout}
                  className="rounded-lg p-2 text-slate-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/auth/login"
                  className="text-sm font-semibold text-slate-700 hover:text-primary dark:text-slate-200 dark:hover:text-white px-3 py-2"
                >
                  Log in
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary/10 hover:bg-primary-hover transition-colors"
                >
                  Enroll Now
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu toggle */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setDemoDropdownOpen(!demoDropdownOpen)}
              className="flex items-center justify-center rounded-full bg-amber-500/10 p-2 text-amber-600 dark:text-amber-400 border border-amber-500/20"
            >
              <ShieldAlert className="h-4 w-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="rounded-lg p-2 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            <div className="space-y-1.5 px-4 py-4.5">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-lg px-3 py-2.5 text-base font-semibold ${
                    isActive(item.href)
                      ? "bg-primary/10 text-primary"
                      : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {item.name}
                </Link>
              ))}

              <div className="border-t border-slate-100 dark:border-slate-800 my-3 pt-3">
                {currentUser ? (
                  <div className="space-y-2">
                    <Link
                      href={`/dashboard/${currentUser.role}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 px-4 py-2.5 text-base font-bold text-primary"
                    >
                      <BookOpen className="h-5 w-5" />
                      <span>Go to Dashboard</span>
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200/60 px-4 py-2.5 text-base font-bold text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="h-5 w-5" />
                      <span>Log Out</span>
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <Link
                      href="/auth/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-base font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/auth/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-base font-semibold text-white"
                    >
                      Enroll Now
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Panel for Demo Switcher on Mobile */}
      <AnimatePresence>
        {demoDropdownOpen && (
          <div className="fixed inset-0 z-50 md:hidden bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 mb-4">
                <h3 className="font-bold text-slate-950 dark:text-white flex items-center gap-2">
                  <ShieldAlert className="h-5 w-5 text-amber-500" />
                  <span>Developer Demo Panel</span>
                </h3>
                <button
                  onClick={() => setDemoDropdownOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
                Switch instantly between roles to test all interfaces without manually inputting passwords.
              </p>
              <div className="space-y-2.5">
                <button
                  onClick={() => {
                    handleDemoSwitch("student");
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3.5 rounded-xl border border-slate-100 dark:border-slate-800 px-4 py-3.5 hover:bg-slate-50 text-left text-sm font-semibold"
                >
                  <User className="h-5 w-5 text-emerald-600" />
                  <div>
                    <div className="text-slate-900 dark:text-white">Student Dashboard</div>
                    <div className="text-[11px] font-normal text-slate-400">View progress, calendars, certificates</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    handleDemoSwitch("teacher");
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3.5 rounded-xl border border-slate-100 dark:border-slate-800 px-4 py-3.5 hover:bg-slate-50 text-left text-sm font-semibold"
                >
                  <GraduationCap className="h-5 w-5 text-primary" />
                  <div>
                    <div className="text-slate-900 dark:text-white">Teacher Dashboard</div>
                    <div className="text-[11px] font-normal text-slate-400">Mark attendance, grade assignments</div>
                  </div>
                </button>
                <button
                  onClick={() => {
                    handleDemoSwitch("admin");
                    setMobileMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-3.5 rounded-xl border border-slate-100 dark:border-slate-800 px-4 py-3.5 hover:bg-slate-50 text-left text-sm font-semibold"
                >
                  <ShieldAlert className="h-5 w-5 text-amber-500" />
                  <div>
                    <div className="text-slate-900 dark:text-white">Admin Dashboard</div>
                    <div className="text-[11px] font-normal text-slate-400">Manage school databases, analytics</div>
                  </div>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
