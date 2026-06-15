"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGlobalState } from "./StateContext";
import {
  LucideIcon,
  Menu,
  X,
  LogOut,
  Bell,
  User as UserIcon,
  ShieldCheck,
  GraduationCap,
  Home,
  Sun,
  Moon,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SidebarItem {
  label: string;
  icon: LucideIcon;
  id: string;
}

interface DashboardLayoutProps {
  sidebarItems: SidebarItem[];
  activeTab: string;
  setActiveTab: (tabId: string) => void;
  children: React.ReactNode;
  title: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  sidebarItems,
  activeTab,
  setActiveTab,
  children,
  title,
}) => {
  const router = useRouter();
  const { currentUser, logout, notifications, markNotificationRead, clearNotifications } = useGlobalState();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-800 dark:text-slate-100 overflow-hidden transition-colors duration-300">
      {/* Mobile Sidebar overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 z-45 bg-black md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-slate-300 p-6 flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <Link href="/" className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                      <svg viewBox="0 0 100 100" className="h-5 w-5 fill-white">
                        <path d="M50 5 L63 35 L95 38 L70 60 L78 92 L50 75 L22 92 L30 60 L5 38 L37 35 Z" />
                      </svg>
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-base font-bold text-white leading-tight">Tarteel Academy</span>
                      <span className="text-[9px] font-semibold text-secondary uppercase -mt-1 tracking-wider">
                        {currentUser?.role || "portal"}
                      </span>
                    </div>
                  </Link>
                  <button onClick={() => setSidebarOpen(false)} className="text-slate-400 hover:text-white p-1">
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav className="space-y-1.5 pt-6 text-left">
                  {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const isSelected = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                          isSelected
                            ? "bg-primary text-white shadow-md shadow-primary/15"
                            : "text-slate-400 hover:bg-slate-800 hover:text-white"
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-slate-800 pt-4 space-y-3.5 text-left">
                <div className="flex items-center gap-3 px-2">
                  <div className="h-9 w-9 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white text-sm font-bold">
                    {currentUser?.name?.charAt(0) || "U"}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white">{currentUser?.name}</span>
                    <span className="text-[10px] text-slate-500 truncate `max-w-[140px]">{currentUser?.email}</span>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 hover:bg-red-900/10 transition-colors"
                >
                  <LogOut className="h-4.5 w-4.5" />
                  <span>Log Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Desktop Sidebar (Permanent) */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-slate-900 text-slate-350 border-r border-slate-800 p-6.5 justify-between">
        <div className="space-y-6">
          <Link href="/" className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-lg shadow-primary/20">
              <svg viewBox="0 0 100 100" className="h-6 w-6 fill-white">
                <path d="M50 5 L63 35 L95 38 L70 60 L78 92 L50 75 L22 92 L30 60 L5 38 L37 35 Z" />
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="text-lg font-bold text-white tracking-tight leading-tight">Tarteel Academy</span>
              <span className="text-[9px] font-bold text-secondary uppercase -mt-0.5 tracking-widest">
                {currentUser?.role || "dashboard"}
              </span>
            </div>
          </Link>

          <nav className="space-y-1.5 pt-8 text-left">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center gap-3.5 rounded-xl px-4.5 py-3.5 text-sm font-semibold transition-all ${
                    isSelected
                      ? "bg-primary text-white shadow-lg shadow-primary/10"
                      : "text-slate-400 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  <Icon className="h-4.5 w-4.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-slate-850 pt-5 space-y-4 text-left">
          {/* Active user details */}
          <div className="flex items-center gap-3 px-1.5">
            <div className="h-10 w-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-white text-sm font-extrabold shadow-sm">
              {currentUser?.name?.charAt(0) || "U"}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-bold text-white truncate `max-w-[130px]">{currentUser?.name}</span>
              <span className="text-[10px] text-slate-500 truncate `max-w-[130px]">{currentUser?.email}</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 hover:bg-red-950/20 transition-colors"
          >
            <LogOut className="h-4.5 w-4.5" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="flex-1 flex flex-col md:pl-64 overflow-hidden">
        {/* Top Header Bar */}
        <header className="h-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-6.5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h2 className="text-lg font-bold text-slate-950 dark:text-white hidden sm:block">
              {title}
            </h2>
          </div>

          {/* Quick navigation settings / notifications */}
          <div className="flex items-center gap-3.5">
            {/* Direct Home Link */}
            <Link
              href="/"
              className="p-2.5 rounded-xl text-slate-500 hover:text-primary hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
              title="Public Home Page"
            >
              <Home className="h-5 w-5" />
            </Link>

            {/* Notifications panel dropdown */}
            <div className="relative">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="relative p-2.5 rounded-xl text-slate-500 hover:text-primary hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors focus:outline-none"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifs.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-4 w-4 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center">
                    {unreadNotifs.length}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notifDropdownOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setNotifDropdownOpen(false)} />
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-2 z-20 w-80 rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-2 shadow-2xl text-left"
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 px-3 py-2 mb-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          Notifications ({unreadNotifs.length} new)
                        </span>
                        <button
                          onClick={clearNotifications}
                          className="text-[10px] font-bold text-red-500 hover:text-red-600 uppercase"
                        >
                          Clear All
                        </button>
                      </div>

                      <div className="max-h-60 overflow-y-auto space-y-1.5 p-1">
                        {notifications.length === 0 ? (
                          <div className="text-center py-8 text-xs text-slate-400 font-medium">
                            No notifications inbox
                          </div>
                        ) : (
                          notifications.map((notif) => (
                            <div
                              key={notif.id}
                              onClick={() => markNotificationRead(notif.id)}
                              className={`p-2.5 rounded-xl transition-all cursor-pointer text-left text-xs ${
                                notif.read
                                  ? "bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-850"
                                  : "bg-primary/5 hover:bg-primary/10 border-l-2 border-primary"
                              }`}
                            >
                              <div className="flex items-center justify-between font-bold text-slate-850 dark:text-white">
                                <span>{notif.title}</span>
                                <span className="text-[9px] text-slate-400 font-normal">{notif.time}</span>
                              </div>
                              <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                                {notif.message}
                              </p>
                            </div>
                          ))
                        )}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Dashboard Content Outlet */}
        <main className="flex-1 overflow-y-auto p-6.5 relative bg-slate-50 dark:bg-slate-950">
          {children}
        </main>
      </div>
    </div>
  );
};
