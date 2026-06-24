"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { fadeInUp } from "./animations";

export default function ProjectsHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
      className="relative z-10 mb-8 overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] px-5 py-7 shadow-[0_18px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:px-7 sm:py-8 lg:mb-10 lg:px-9"
    >
      {/* Soft glow */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-56 w-56 rounded-full bg-[#ff6a00]/15 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_top_right,rgba(255,154,61,0.12),transparent_55%)]" />

      {/* Small visual tag without text */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.65, ease: "easeOut", delay: 0.25 }}
        className="relative mb-5 flex items-center gap-3"
      >
        <span className="grid size-10 place-items-center rounded-2xl border border-[#ff9a3d]/30 bg-[#ff6a00]/10 text-[#ff9a3d] shadow-[0_0_24px_rgba(255,106,0,0.18)]">
          <Sparkles className="size-5" />
        </span>

        <span className="h-px w-24 bg-gradient-to-r from-[#ff9a3d] to-transparent" />
      </motion.div>

      <motion.h1
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.78, ease: "easeOut", delay: 0.38 }}
        className="relative text-5xl font-semibold leading-[0.92] tracking-[-0.06em] text-white drop-shadow-[0_0_34px_rgba(255,106,0,0.22)] sm:text-6xl md:text-7xl lg:text-8xl"
      >
        My{" "}
        <span className="bg-gradient-to-r from-white via-[#f1d6c2] to-[#ff9a3d] bg-clip-text text-transparent">
          Work.
        </span>
      </motion.h1>

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ duration: 0.72, ease: "easeOut", delay: 0.55 }}
        className="relative mt-6 max-w-[820px]"
      >
        <p className="text-base leading-7 text-[#c8c8c8] sm:text-lg sm:leading-8">
          A focused collection of projects that show how I turn ideas into
          clean, interactive, and visually polished digital experiences.
        </p>

        <p className="mt-2 text-base leading-7 text-[#9f9f9f] sm:text-lg sm:leading-8">
          Each project is built with attention to layout, motion,
          responsiveness, and user experience.
        </p>
      </motion.div>
    </motion.div>
  );
}