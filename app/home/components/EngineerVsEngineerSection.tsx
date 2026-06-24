"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Layers,
  Palette,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import SectionTitle from "./SectionTitle";

const comparisonRows = [
  {
    point: "Project Thinking",
    typical: "Focuses mostly on completing the assigned task.",
    mine: "Understands the full goal, user flow, brand feel, and final business purpose.",
  },
  {
    point: "Design Sense",
    typical: "Builds the layout, but visual spacing and polish may feel basic.",
    mine: "Creates clean, premium, balanced interfaces with strong hierarchy and smooth details.",
  },
  {
    point: "Frontend Quality",
    typical:
      "Writes code that works, but may be hard to scale or update later.",
    mine: "Builds clean, reusable, responsive components with organized structure.",
  },
  {
    point: "Responsiveness",
    typical: "Makes the design fit mobile after the desktop version.",
    mine: "Plans desktop, tablet, and mobile layouts carefully from the start.",
  },
  {
    point: "Animation",
    typical: "Adds simple effects or avoids motion completely.",
    mine: "Uses smooth, meaningful animations that improve the user experience.",
  },
  {
    point: "Final Polish",
    typical: "Stops when the feature is technically working.",
    mine: "Checks spacing, alignment, performance, consistency, and final presentation.",
  },
];

const strengths = [
  {
    title: "Design-first mindset",
    description:
      "I do not only write code. I think about layout, typography, spacing, colors, and the first impression of every section.",
    icon: Palette,
  },
  {
    title: "Clean development",
    description:
      "I create reusable components, responsive structure, smooth animations, and code that is easier to manage later.",
    icon: Code2,
  },
  {
    title: "Complete experience",
    description:
      "From idea to final polish, I focus on building websites that look premium, feel smooth, and work properly.",
    icon: Sparkles,
  },
];

export default function EngineerVsEngineerSection() {
  return (
    <section
      id="why-different"
      className="relative scroll-mt-8 overflow-hidden border-t border-white/10 py-14 sm:py-16 md:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-80 w-80 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6a00]/[0.045] blur-[110px]" />

      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:56px_56px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <SectionTitle
          label="Why Different"
          title="Not just another engineer"
          description="I combine design thinking with development execution, so the final website is not only functional but also polished, responsive, and visually memorable."
        />

        {/* Top highlight card */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 overflow-hidden rounded-[1.45rem] p-[1px] sm:mt-12 sm:rounded-[1.8rem]"
        >
          <div className="absolute inset-0 rounded-[1.8rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,106,0,0.26),rgba(255,154,61,0.08),rgba(255,255,255,0.08))]" />

          <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.07),rgba(255,255,255,0.025))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.3)] backdrop-blur-2xl sm:rounded-[1.75rem] sm:p-8 lg:p-10">
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#ff6a00]/14 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-[#ff9a3d]/10 blur-3xl" />

            <div className="relative z-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              {/* Left content */}
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#ff6a00]/25 bg-[#ff6a00]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a3d]">
                  <Zap className="size-4" />
                  My working style
                </div>

                <h3 className="max-w-xl text-3xl font-semibold tracking-normal text-white sm:text-4xl lg:text-5xl">
                  Design mind.
                  <br />
                  Developer execution.
                </h3>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/62 sm:text-[15px]">
                  Many engineers can build a working website, but I focus on
                  creating a complete digital experience. That means clean
                  visuals, smooth interaction, responsive layout, organized
                  code, and final polish that makes the project feel premium.
                </p>
              </div>

              {/* Right visual */}
              <div className="relative">
                <div className="relative mx-auto max-w-md rounded-[1.6rem] border border-white/10 bg-black/30 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="absolute inset-0 rounded-[1.6rem] bg-[radial-gradient(circle_at_top,rgba(255,106,0,0.18),transparent_55%)]" />

                  <div className="relative space-y-3">
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                      <div className="flex items-center gap-3">
                        <div className="grid size-11 place-items-center rounded-xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
                          <Palette className="size-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Visual Polish
                          </p>
                          <p className="mt-1 text-xs text-white/45">
                            spacing / hierarchy / premium feel
                          </p>
                        </div>
                      </div>
                      <CheckCircle2 className="size-5 text-[#ff9a3d]" />
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
                      <div className="flex items-center gap-3">
                        <div className="grid size-11 place-items-center rounded-xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
                          <Code2 className="size-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Clean Code
                          </p>
                          <p className="mt-1 text-xs text-white/45">
                            components / responsive / scalable
                          </p>
                        </div>
                      </div>
                      <CheckCircle2 className="size-5 text-[#ff9a3d]" />
                    </div>

                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 p-4">
                      <div className="flex items-center gap-3">
                        <div className="grid size-11 place-items-center rounded-xl border border-[#ff9a3d]/35 bg-black/25 text-[#ff9a3d]">
                          <Sparkles className="size-5" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            Final Experience
                          </p>
                          <p className="mt-1 text-xs text-white/50">
                            smooth / modern / client-ready
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="size-5 text-[#ff9a3d]" />
                    </div>
                  </div>
                </div>

                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="pointer-events-none absolute -right-3 -top-5 hidden size-24 rounded-full border border-dashed border-[#ff9a3d]/35 sm:block"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Strength cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_18px_58px_rgba(0,0,0,0.22)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff6a00]/35 hover:bg-white/[0.065]"
              >
                <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-[#ff6a00]/0 blur-3xl transition-all duration-500 group-hover:bg-[#ff6a00]/14" />

                <div className="relative z-10 grid size-12 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
                  <Icon className="size-5" />
                </div>

                <h4 className="relative z-10 mt-5 text-lg font-semibold tracking-[-0.035em] text-white">
                  {item.title}
                </h4>

                <p className="relative z-10 mt-3 text-sm leading-7 text-white/58">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 overflow-hidden rounded-[1.8rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.055),rgba(255,255,255,0.022))] shadow-[0_22px_70px_rgba(0,0,0,0.26)] backdrop-blur-2xl"
        >
          {/* Desktop header */}
          <div className="hidden grid-cols-[0.8fr_1fr_1fr] border-b border-white/10 bg-white/[0.035] md:grid">
            <div className="p-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
              Focus Area
            </div>
            <div className="border-l border-white/10 p-5 text-xs font-semibold uppercase tracking-[0.18em] text-white/40">
              Typical Engineer
            </div>
            <div className="border-l border-white/10 p-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#ff9a3d]">
              My Approach
            </div>
          </div>

          <div>
            {comparisonRows.map((row) => (
              <div
                key={row.point}
                className="grid border-b border-white/10 last:border-b-0 md:grid-cols-[0.8fr_1fr_1fr]"
              >
                <div className="bg-white/[0.025] p-5">
                  <p className="text-sm font-semibold text-white">
                    {row.point}
                  </p>
                </div>

                <div className="border-t border-white/10 p-5 md:border-l md:border-t-0">
                  <div className="mb-2 flex items-center gap-2 md:hidden">
                    <X className="size-4 text-white/35" />
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/35">
                      Typical Engineer
                    </span>
                  </div>

                  <p className="text-sm leading-7 text-white/52">
                    {row.typical}
                  </p>
                </div>

                <div className="border-t border-white/10 p-5 md:border-l md:border-t-0">
                  <div className="mb-2 flex items-center gap-2 md:hidden">
                    <CheckCircle2 className="size-4 text-[#ff9a3d]" />
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ff9a3d]">
                      My Approach
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <CheckCircle2 className="mt-1 hidden size-4 shrink-0 text-[#ff9a3d] md:block" />
                    <p className="text-sm leading-7 text-white/72">
                      {row.mine}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-3xl text-center"
        >
          <div className="inline-flex max-w-full items-start gap-2 rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 px-5 py-3 text-left text-sm text-white/70 sm:items-center sm:rounded-full sm:text-center">
            <Layers className="size-4 text-[#ff9a3d]" />
            <span>
              My difference is simple: I build websites with both creative taste
              and technical structure.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
