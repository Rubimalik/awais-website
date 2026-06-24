"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Layers,
  Palette,
  Rocket,
  Sparkles,
} from "lucide-react";
import SectionTitle from "./SectionTitle";

const skillPills = [
  "UI/UX Thinking",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Framer Motion",
  "Full Stack",
  "Responsive",
  "Deployment",
];

const journeyItems = [
  {
    number: "01",
    title: "Design Foundation",
    description:
      "Started with strong visual design skills including layout, typography, color balance, branding, and visual hierarchy. This helps me create websites that feel polished from the first impression.",
    tags: ["Branding", "Layout", "Typography", "Visual Design"],
    icon: Palette,
  },
  {
    number: "02",
    title: "Frontend Craft",
    description:
      "I build responsive interfaces with React, Next.js, Tailwind CSS, and Framer Motion, focusing on clean components, smooth animations, and user-friendly layouts.",
    tags: ["React", "Next.js", "Tailwind", "Motion"],
    icon: Code2,
  },
  {
    number: "03",
    title: "Full-stack Systems",
    description:
      "I work with authentication, databases, dashboards, product flows, APIs, and backend logic to create complete websites instead of only static pages.",
    tags: ["Auth", "Database", "Dashboards", "APIs"],
    icon: Database,
  },
  {
    number: "04",
    title: "Launch-ready Polish",
    description:
      "Before delivery, I focus on responsiveness, spacing, performance, SEO basics, deployment, and final testing so the website feels clean and professional.",
    tags: ["Responsive", "SEO Basics", "Testing", "Deployment"],
    icon: Rocket,
  },
];

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-white/10 py-16 md:py-20"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6a00]/[0.035] blur-[110px]" />

      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5">
        <SectionTitle
          label="Experience"
          title="Full-stack journey"
          description="A practical journey of combining visual design, frontend development, backend logic, and real-world project execution to build websites that look premium and work smoothly."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.35fr] lg:items-start">
          {/* Left intro card */}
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
                  Capability Journey
                </div>

                <h3 className="text-3xl font-semibold tracking-[-0.055em] text-white sm:text-4xl">
                  Design
                  <span className="mx-2 text-[#ff9a3d]">→</span>
                  Code
                  <span className="mx-2 text-[#ff9a3d]">→</span>
                  Launch
                </h3>

                <p className="mt-5 text-sm leading-7 text-white/62 sm:text-[15px]">
                  My experience combines creative design thinking with modern
                  web development. I focus on building websites that are
                  visually polished, responsive, smooth, and technically
                  structured.
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {skillPills.map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/55 transition-colors duration-300 hover:border-[#ff6a00]/30 hover:text-[#ff9a3d]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-8 rounded-2xl border border-[#ff6a00]/20 bg-[#ff6a00]/10 p-5">
                  <div className="flex items-start gap-4">
                    <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#ff9a3d]/30 bg-black/25 text-[#ff9a3d]">
                      <Layers className="size-5" />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        What this means for your project
                      </h4>
                      <p className="mt-2 text-xs leading-6 text-white/58">
                        You get a website that is not only coded properly, but
                        also designed with spacing, hierarchy, responsiveness,
                        animation, and final polish in mind.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right journey cards */}
          <div className="relative">
            {/* Connector line */}
            <div className="pointer-events-none absolute left-5 top-5 hidden h-[calc(100%-2.5rem)] w-px bg-gradient-to-b from-[#ff6a00]/0 via-[#ff6a00]/35 to-[#ff6a00]/0 sm:block" />

            <div className="space-y-5">
              {journeyItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
                    whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    viewport={{ once: true, amount: 0.22 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{
                      y: -5,
                      boxShadow: "0 24px 80px rgba(255,106,0,0.14)",
                    }}
                    className="group relative sm:pl-14"
                  >
                    {/* Step dot */}
                    <div className="absolute left-0 top-7 hidden size-10 place-items-center rounded-full border border-[#ff6a00]/35 bg-black shadow-[0_0_28px_rgba(255,106,0,0.25)] sm:grid">
                      <span className="absolute size-6 rounded-full bg-[#ff6a00]/16 blur-md" />
                      <span className="relative size-2.5 rounded-full bg-[#ff9a3d] shadow-[0_0_16px_rgba(255,154,61,0.8)]" />
                    </div>

                    <div className="relative overflow-hidden rounded-[1.55rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.06),rgba(255,255,255,0.025))] p-5 shadow-[0_18px_58px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition-all duration-300 group-hover:border-[#ff6a00]/35 group-hover:bg-white/[0.06] sm:p-6">
                      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ff6a00]/0 blur-3xl transition-all duration-500 group-hover:bg-[#ff6a00]/14" />

                      <span className="absolute right-5 top-5 text-5xl font-black tracking-[-0.08em] text-white/[0.035] transition-colors duration-300 group-hover:text-[#ff6a00]/12">
                        {item.number}
                      </span>

                      <div className="relative z-10 flex flex-col gap-5 sm:flex-row">
                        <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d] shadow-[0_0_26px_rgba(255,106,0,0.14)]">
                          <Icon className="size-5" />
                        </div>

                        <div className="min-w-0">
                          <div className="mb-2 flex items-center gap-3 sm:hidden">
                            <span className="h-px w-8 bg-[#ff6a00]/60" />
                            <span className="text-xs font-semibold text-[#ff9a3d]">
                              {item.number}
                            </span>
                          </div>

                          <h4 className="text-xl font-semibold tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-[#ff9a3d]">
                            {item.title}
                          </h4>

                          <p className="mt-3 text-sm leading-7 text-white/58 transition-colors duration-300 group-hover:text-white/72">
                            {item.description}
                          </p>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {item.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/48 transition-colors duration-300 group-hover:border-[#ff6a00]/25 group-hover:text-white/70"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#ff6a00] to-transparent opacity-45" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
