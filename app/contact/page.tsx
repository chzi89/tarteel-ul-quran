"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { IslamicBackground } from "@/components/IslamicBackground";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageSquare, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", phone: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const contactMethods = [
    {
      title: "Direct WhatsApp",
      desc: "Fastest response for schedules and assessments.",
      value: "+1 (234) 567-890",
      actionLabel: "Chat Now",
      href: "https://wa.me/1234567890",
      icon: MessageSquare,
      colorClass: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    },
    {
      title: "Support Email",
      desc: "General billing and admission concerns.",
      value: "support@tarteelacademy.com",
      actionLabel: "Send Email",
      href: "mailto:support@tarteelacademy.com",
      icon: Mail,
      colorClass: "bg-primary/10 text-primary border-primary/20",
    },
    {
      title: "Academic Registrar",
      desc: "Administrative phone lines (Mon-Fri).",
      value: "+1 (234) 567-899",
      actionLabel: "Call Support",
      href: "tel:+1234567899",
      icon: Phone,
      colorClass: "bg-amber-500/10 text-amber-600 border-amber-500/20",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 transition-colors duration-300">
      <Navbar />

      <main className="relative flex-grow">
        <IslamicBackground />

        {/* Hero Section */}
        <section className="relative pt-20 pb-12 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
              Contact Us
            </h1>
            <p className="text-base md:text-lg text-slate-500 max-w-xl mx-auto">
              Get in touch with our administrators to configure your learning schedule or activate a free trial.
            </p>
          </div>
        </section>

        {/* Contact Info Methods */}
        <section className="py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contactMethods.map((method) => {
                const IconComponent = method.icon;
                return (
                  <div
                    key={method.title}
                    className={`glass-card rounded-2xl p-6.5 text-left border ${method.colorClass} shadow-sm flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white dark:bg-slate-900 shadow-sm mb-5">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {method.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1">{method.desc}</p>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-4">
                        {method.value}
                      </p>
                    </div>

                    <a
                      href={method.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-primary transition-colors py-2.5 text-xs font-semibold"
                    >
                      {method.actionLabel}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Form and Google Map */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Form panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="glass-card rounded-3xl p-8 border border-teal-500/5 shadow-md text-left"
              >
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  Send a Message
                </h2>

                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-450 flex items-center gap-3 text-sm font-semibold"
                  >
                    <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
                    <span>JazakAllah Khair! Your message has been received. Our team will contact you shortly.</span>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Your Name</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                        placeholder="Omar Farooq"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Email Address</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                        placeholder="omar@gmail.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Phone Number</label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-500">Subject</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800"
                        placeholder="Course Inquiry / Free Trial"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Message</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl bg-slate-50 dark:bg-slate-900 px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary border border-slate-200 dark:border-slate-800 resize-none"
                      placeholder="Please enter your request details here..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-hover px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all duration-350 mt-6"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              </motion.div>

              {/* Vector Map / Location panel */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="flex flex-col justify-between h-full space-y-6"
              >
                <div className="glass-card rounded-3xl p-6.5 border border-teal-500/5 shadow-md flex-grow overflow-hidden flex flex-col justify-between">
                  <div className="text-left space-y-3.5 mb-6">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Academy HQ Coordinates</h3>
                    <div className="space-y-2.5 text-sm text-slate-500 dark:text-slate-400">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="h-5 w-5 text-secondary flex-shrink-0 mt-0.5" />
                        <span>123 Quranic Education Blvd, Suite 400, Chicago, IL 60601, United States</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail className="h-5 w-5 text-secondary flex-shrink-0" />
                        <span>admissions@tarteelacademy.com</span>
                      </div>
                    </div>
                  </div>

                  {/* Mock Interactive Maps Frame */}
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-850 h-64 bg-slate-100 flex items-center justify-center">
                    {/* Simulated Map Background */}
                    <div className="absolute inset-0 bg-teal-900/5 dark:bg-slate-950 grid-bg opacity-70" />
                    <div className="relative z-10 flex flex-col items-center gap-2">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30 animate-bounce">
                        <MapPin className="h-5 w-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 dark:text-slate-100 bg-white dark:bg-slate-900 px-3 py-1.5 rounded-full border border-slate-200 shadow-md">
                        Tarteel-ul-Quran Academy
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
