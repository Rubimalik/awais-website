"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Rocket } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function ProjectsCTA() {
  return (
    <motion.section
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mt-14 overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(135deg,rgba(255,106,0,0.14),rgba(255,255,255,0.055)_42%,rgba(255,154,61,0.08))] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-2xl sm:p-8 lg:p-10"
    >
      <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#ff6a00]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-28 left-8 h-64 w-64 rounded-full bg-[#ff9a3d]/10 blur-3xl" />

      <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <span className="mb-4 inline-grid size-12 place-items-center rounded-2xl border border-[#ff9a3d]/30 bg-[#ff6a00]/12 text-[#ff9a3d] shadow-[0_0_30px_rgba(255,106,0,0.18)]">
            <Rocket className="size-6" />
          </span>

          <h2 className="text-3xl font-semibold text-white sm:text-4xl">
            Have a project in mind?
          </h2>

          <p className="mt-3 text-base leading-8 text-white/68">
            Let&apos;s build a clean, smooth, and professional digital
            experience.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6a00] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_16px_38px_rgba(255,106,0,0.28)] transition-all duration-300 hover:bg-[#ff7a18]"
          >
            Start a project
            <ArrowRight className="size-4" />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.055] px-6 py-3.5 text-sm font-semibold text-white/70 transition-all duration-300 hover:border-[#ff9a3d]/45 hover:text-[#ff9a3d]"
          >
            Back to home
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
