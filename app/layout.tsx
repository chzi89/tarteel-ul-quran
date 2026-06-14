import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { StateProvider } from "@/components/StateContext";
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
        <StateProvider>
          <div className="min-h-full flex flex-col">
            <main className="flex-1">{children}</main>
          </div>
        </StateProvider>
      </body>
    </html>
  );
}
