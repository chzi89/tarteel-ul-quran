import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tarteel-ul-Quran Academy",
  description: "Online Quran learning with Tajweed, recitation, and Islamic education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
        <div className="min-h-full flex flex-col">
          <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/95">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
              <Link href="/" className="text-xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Tarteel-ul-Quran
              </Link>
              <nav className="hidden items-center gap-8 md:flex">
                <Link href="#about" className="site-nav-link">
                  About
                </Link>
                <Link href="#courses" className="site-nav-link">
                  Courses
                </Link>
                <Link href="#contact" className="site-nav-link">
                  Contact
                </Link>
              </nav>
            </div>
          </header>
          <div className="flex-1">{children}</div>
        </div>
      </body>
    </html>
  );
}
