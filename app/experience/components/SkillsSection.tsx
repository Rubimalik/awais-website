"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Gauge,
  Layers,
  MonitorSmartphone,
  Palette,
  Sparkles,
} from "lucide-react";
import { skills } from "../data";
import SectionTitle from "./SectionTitle";

const highlights = [
  "Modern frontend structure",
  "Responsive layouts",
  "Smooth animations",
  "Clean code quality",
];

function getSkillMeta(skill: string) {
  const lowerSkill = skill.toLowerCase();

  if (lowerSkill.includes("html")) {
    return {
      category: "Structure",
      icon: Code2,
    };
  }

  if (lowerSkill.includes("css") || lowerSkill.includes("tailwind")) {
    return {
      category: "Styling",
      icon: Palette,
    };
  }

  if (
    lowerSkill.includes("javascript") ||
    lowerSkill.includes("typescript") ||
    lowerSkill.includes("clean code")
  ) {
    return {
      category: "Code Quality",
      icon: Code2,
    };
  }

  if (lowerSkill.includes("react") || lowerSkill.includes("next")) {
    return {
      category: "Frontend",
      icon: Layers,
    };
  }

  if (lowerSkill.includes("motion")) {
    return {
      category: "Animation",
      icon: Sparkles,
    };
  }

  if (lowerSkill.includes("ui")) {
    return {
      category: "Visual Design",
      icon: Palette,
    };
  }

  if (lowerSkill.includes("responsive")) {
    return {
      category: "All Devices",
      icon: MonitorSmartphone,
    };
  }

  if (lowerSkill.includes("performance")) {
    return {
      category: "Optimization",
      icon: Gauge,
    };
  }

  return {
    category: "Technology",
    icon: Sparkles,
  };
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-t border-white/10 py-16 md:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-10 h-72 w-72 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6a00]/[0.035] blur-[110px]" />

      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <SectionTitle
          label="Skills"
          title="Tools & technologies"
          description="A focused stack for creating modern, responsive, animated, and performance-friendly websites."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.35fr] lg:items-start">
          {/* Left console card */}
          <motion.div
            initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-24"
          >
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))] p-6 shadow-[0_22px_80px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:p-8">
              <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#ff6a00]/14 blur-3xl" />
              <div className="pointer-events-none absolute -left-16 bottom-0 h-44 w-44 rounded-full bg-[#ff9a3d]/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ff6a00]/25 bg-[#ff6a00]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a3d]">
                  <Sparkles className="size-4" />
                  Tech Stack
                </div>

                <h3 className="text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl">
                  Design
                  <span className="mx-2 text-[#ff9a3d]">+</span>
                  Build
                  <span className="mx-2 text-[#ff9a3d]">+</span>
                  Optimize
                </h3>

                <p className="mt-5 text-sm leading-7 text-white/62 sm:text-[15px]">
                  I use these tools and skills to create websites that look
                  premium, feel smooth, stay responsive, and remain clean from
                  design to final code.
                </p>

                <div className="mt-7 grid gap-3">
                  {highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] px-4 py-3"
                    >
                      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#ff6a00]/10 text-[#ff9a3d]">
                        <Sparkles className="size-3.5" />
                      </span>

                      <span className="text-sm text-white/62">{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 overflow-hidden rounded-2xl border border-[#ff6a00]/20 bg-black/35 p-5">
                  <div className="mb-4 flex items-center gap-2">
                    <span className="size-2.5 rounded-full bg-[#ff6a00]" />
                    <span className="size-2.5 rounded-full bg-[#ff9a3d]/70" />
                    <span className="size-2.5 rounded-full bg-white/20" />
                  </div>

                  <pre className="overflow-x-auto text-xs leading-6 text-white/58">
                    <code>
                      {`const stack = {
  structure: "HTML",
  styling: "CSS + Tailwind",
  logic: "JavaScript",
  frontend: "React + Next.js",
  motion: "Framer Motion",
  quality: "Clean Code",
};`}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Skills grid */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.055,
                },
              },
            }}
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
          >
            {skills.map((skill, index) => {
              const meta = getSkillMeta(skill);
              const Icon = meta.icon;

              return (
                <motion.div
                  key={skill}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 28,
                      filter: "blur(6px)",
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    },
                  }}
                  transition={{
                    duration: 0.62,
                    delay: index * 0.035,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{
                    y: -7,
                    scale: 1.02,
                    boxShadow: "0 22px 70px rgba(255,106,0,0.14)",
                    transition: { duration: 0.25, ease: "easeOut" },
                  }}
                  className="group relative min-h-[175px] overflow-hidden rounded-[1.45rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.065),rgba(255,255,255,0.025))] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.28)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff6a00]/45 hover:bg-white/[0.075]"
                >
                  {/* Hover shine */}
                  <div className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent,rgba(255,255,255,0.13),transparent)] transition-transform duration-700 group-hover:translate-x-full" />

                  {/* Card glow */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ff6a00]/0 blur-3xl transition-all duration-500 group-hover:bg-[#ff6a00]/18" />

                  {/* Top row */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d] shadow-[0_0_24px_rgba(255,106,0,0.14)]">
                      <Icon className="size-5" />
                    </div>

                    <span className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1 text-xs font-semibold text-white/40 transition-colors duration-300 group-hover:border-[#ff6a00]/30 group-hover:text-[#ff9a3d]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Skill content */}
                  <div className="relative z-10 mt-6">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#ff9a3d]/80">
                      {meta.category}
                    </p>

                    <h4 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-white/90 transition-colors duration-300 group-hover:text-white">
                      {skill}
                    </h4>
                  </div>

                  {/* Bottom animated line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.65,
                      delay: 0.12 + index * 0.035,
                      ease: "easeOut",
                    }}
                    className="absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r from-[#ff6a00] via-[#ff9a3d] to-transparent opacity-60"
                  />

                  {/* Corner dot */}
                  <span className="absolute bottom-5 right-5 size-2 rounded-full bg-[#ff6a00]/50 shadow-[0_0_16px_rgba(255,106,0,0.65)] transition-all duration-300 group-hover:scale-150 group-hover:bg-[#ff9a3d]" />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
