"use client";

import React from "react";
import { motion } from "framer-motion";

export const IslamicBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-slate-50/50 dark:bg-slate-950/20">
      {/* Decorative Grid */}
      <div className="absolute inset-0 grid-bg opacity-70" />

      {/* Top Right Ornament */}
      <motion.div
        className="absolute -top-20 -right-20 w-80 h-80 text-primary/10 dark:text-primary/5"
        animate={{
          rotate: 360,
          scale: [1, 1.05, 1],
        }}
        transition={{
          rotate: { duration: 40, repeat: Infinity, ease: "linear" },
          scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* 8-pointed star */}
          <path
            d="M100 0 L125 70 L200 100 L125 130 L100 200 L75 130 L0 100 L75 70 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          {/* Rotated 8-pointed star */}
          <path
            d="M100 0 L125 70 L200 100 L125 130 L100 200 L75 130 L0 100 L75 70 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            transform="rotate(45 100 100)"
          />
          <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="100" cy="100" r="25" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M100 20 L100 180 M20 100 L180 100" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
        </svg>
      </motion.div>

      {/* Bottom Left Ornament */}
      <motion.div
        className="absolute -bottom-40 -left-40 w-96 h-96 text-secondary/10 dark:text-secondary/5"
        animate={{
          rotate: -360,
          scale: [1, 1.08, 1],
        }}
        transition={{
          rotate: { duration: 50, repeat: Infinity, ease: "linear" },
          scale: { duration: 12, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <path
            d="M100 0 L125 70 L200 100 L125 130 L100 200 L75 130 L0 100 L75 70 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <path
            d="M100 0 L125 70 L200 100 L125 130 L100 200 L75 130 L0 100 L75 70 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            transform="rotate(45 100 100)"
          />
          <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
          {/* Inner details */}
          <path
            d="M100 45 L115 85 L155 100 L115 115 L100 155 L85 115 L45 100 L85 85 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            transform="rotate(22.5 100 100)"
          />
        </svg>
      </motion.div>

      {/* Floating Small Stars */}
      <motion.div
        className="absolute top-1/4 left-10 w-8 h-8 text-primary/20 dark:text-primary/10"
        animate={{
          y: [0, -15, 0],
          opacity: [0.3, 0.7, 0.3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path d="M50 0 L65 35 L100 50 L65 65 L50 100 L35 65 L0 50 L35 35 Z" fill="currentColor" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute top-2/3 right-1/4 w-12 h-12 text-secondary/20 dark:text-secondary/10"
        animate={{
          y: [0, 20, 0],
          opacity: [0.2, 0.6, 0.2],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <path
            d="M50 0 L65 35 L100 50 L65 65 L50 100 L35 65 L0 50 L35 35 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            d="M50 0 L65 35 L100 50 L65 65 L50 100 L35 65 L0 50 L35 35 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            transform="rotate(45 50 50)"
          />
        </svg>
      </motion.div>

      {/* Mosque Silhouette Overlay at the very bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-40 opacity-[0.03] dark:opacity-[0.02] flex items-end justify-center pointer-events-none">
        <svg viewBox="0 0 800 200" className="w-full max-w-4xl h-full fill-primary">
          <path d="M 0 200 L 0 180 Q 20 180 40 170 Q 60 160 80 160 Q 100 160 120 170 L 120 120 A 30 30 0 0 1 180 120 L 180 170 Q 200 180 220 180 Q 240 180 260 150 Q 280 120 300 120 A 40 40 0 0 1 380 120 L 380 180 Q 400 190 420 190 L 420 80 A 25 25 0 0 1 470 80 L 470 190 Q 490 190 510 170 L 510 130 A 20 20 0 0 1 550 130 L 550 170 Q 570 180 590 180 A 30 30 0 0 0 650 150 L 650 180 L 800 180 L 800 200 Z" />
          <rect x="150" y="40" width="4" height="80" />
          <polygon points="152,20 148,40 156,40" />
          <rect x="445" y="10" width="5" height="70" />
          <polygon points="447.5,-5 442.5,10 452.5,10" />
          <rect x="530" y="60" width="3" height="70" />
          <polygon points="531.5,45 528.5,60 534.5,60" />
        </svg>
      </div>
    </div>
  );
};
