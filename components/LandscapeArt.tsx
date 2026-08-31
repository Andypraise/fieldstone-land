"use client";

import { motion } from "framer-motion";

export default function LandscapeArt() {
  return (
    <svg
      viewBox="0 0 800 700"
      className="h-full w-full"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e08349" />
          <stop offset="55%" stopColor="#d9a441" />
          <stop offset="100%" stopColor="#f2e8d5" />
        </linearGradient>
        <linearGradient id="hillFar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c8a5c" />
          <stop offset="100%" stopColor="#566341" />
        </linearGradient>
        <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d5a3d" />
          <stop offset="100%" stopColor="#274128" />
        </linearGradient>
        <linearGradient id="hillNear" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b3a2b" />
          <stop offset="100%" stopColor="#122a1f" />
        </linearGradient>
      </defs>

      <rect width="800" height="700" fill="url(#sky)" />

      <motion.circle
        cx="620"
        cy="150"
        r="70"
        fill="#f9f4e8"
        opacity={0.9}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 0.9, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />

      <g opacity={0.25} stroke="#f2e8d5" strokeWidth="2" fill="none">
        <path d="M0,420 C150,390 300,440 450,410 C600,385 700,415 800,395" />
        <path d="M0,450 C150,420 300,470 450,440 C600,415 700,445 800,425" />
      </g>

      <motion.path
        d="M0,470 C120,400 220,420 320,450 C420,480 520,380 620,410 C700,432 760,400 800,415 L800,700 L0,700 Z"
        fill="url(#hillFar)"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.path
        d="M0,540 C100,500 200,560 320,520 C440,480 540,560 660,520 C720,502 760,515 800,505 L800,700 L0,700 Z"
        fill="url(#hillMid)"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.path
        d="M0,610 C130,570 260,630 400,590 C540,550 660,620 800,585 L800,700 L0,700 Z"
        fill="url(#hillNear)"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.g
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
      >
        <line x1="330" y1="560" x2="330" y2="600" stroke="#f2e8d5" strokeWidth="2" />
        <circle cx="330" cy="552" r="9" fill="#c1622d" stroke="#f2e8d5" strokeWidth="2" />
      </motion.g>
    </svg>
  );
}