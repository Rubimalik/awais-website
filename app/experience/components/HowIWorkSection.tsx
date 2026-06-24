"use client";

import { motion } from "framer-motion";
import { Search, Palette, Code2, Rocket, Sparkles } from "lucide-react";
import SectionTitle from "./SectionTitle";

const workSteps = [
  {
    number: "01",
    title: "Discover & Define",
    description:
      "I understand your goals, audience, project scope, and the right direction before starting the design.",
    icon: Search,
    position: "xl:left-[3%] xl:top-[7%]",
  },
  {
    number: "02",
    title: "Design & Prototype",
    description:
      "I create a clean visual direction with layouts, typography, colors, spacing, and user-friendly structure.",
    icon: Palette,
    position: "xl:right-[3%] xl:top-[7%]",
  },
  {
    number: "03",
    title: "Build, Launch & Iterate",
    description:
      "I build the final interface with responsive code, smooth animations, testing, and refined details.",
    icon: Code2,
    position: "xl:left-[9%] xl:bottom-[8%]",
  },
  {
    number: "04",
    title: "Support & Improve",
    description:
      "After launch, I can help with updates, improvements, fixes, and future feature enhancements.",
    icon: Rocket,
    position: "xl:right-[9%] xl:bottom-[8%]",
  },
];

const cardVariants = {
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
};

export default function HowIWorkSection({
  embedded = false,
}: {
  embedded?: boolean;
} = {}) {
  const containerPadding = embedded ? "px-0" : "px-5 sm:px-6";

  return (
    <section
      id="process"
      className="relative scroll-mt-8 overflow-hidden border-t border-white/10 py-14 sm:py-16 md:py-20"
    >
      {/* Background glows */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-[#ff6a00]/10 blur-[100px]" />
      <div className="pointer-events-none absolute -left-28 bottom-10 h-72 w-72 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 top-24 h-72 w-72 rounded-full bg-[#ff6a00]/10 blur-3xl" />

      <div
        className={`relative z-10 mx-auto w-full max-w-6xl ${containerPadding}`}
      >
        <SectionTitle
          label="Process"
          title="How I Work"
          description="From discovery to launch - a transparent process you can follow at every step."
        />
      </div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
        className={`relative mx-auto mt-8 w-full max-w-6xl sm:mt-10 ${containerPadding}`}
      >
        {/* Desktop circular workflow */}
        <div className="relative mx-auto hidden min-h-[520px] max-w-5xl xl:block">
          {/* Main circle area */}
          <motion.div
            initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-1/2 top-1/2 size-[360px] -translate-x-1/2 -translate-y-1/2"
          >
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full border-[10px] border-[#ff9a3d]/20 shadow-[0_0_70px_rgba(255,106,0,0.15)]" />

            {/* Animated progress points */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-0 rounded-full"
            >
              <span className="absolute left-1/2 top-[-2px] size-5 -translate-x-1/2 rounded-full bg-[#ff9a3d] shadow-[0_0_28px_rgba(255,154,61,0.95)]" />
              <span className="absolute right-[-2px] top-1/2 size-4 -translate-y-1/2 rounded-full bg-[#ff6a00] shadow-[0_0_24px_rgba(255,106,0,0.85)]" />
              <span className="absolute bottom-[-2px] left-1/2 size-4 -translate-x-1/2 rounded-full bg-[#ff9a3d] shadow-[0_0_24px_rgba(255,154,61,0.8)]" />
              <span className="absolute left-[-2px] top-1/2 size-4 -translate-y-1/2 rounded-full bg-[#ff6a00] shadow-[0_0_24px_rgba(255,106,0,0.8)]" />
            </motion.div>

            {/* Inner dashed ring */}
            <div className="absolute inset-[40px] rounded-full border-2 border-dashed border-[#ff9a3d]/35" />

            {/* Orange center circle */}
            <div className="absolute left-1/2 top-1/2 flex size-[190px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#ff9a3d]/30 bg-[radial-gradient(circle_at_top,#ff9a3d_0%,#ff6a00_45%,#7a2d00_100%)] text-center shadow-[0_0_58px_rgba(255,106,0,0.32),0_24px_70px_rgba(0,0,0,0.42)]">
              <div className="mb-3 grid size-10 place-items-center rounded-2xl border border-white/20 bg-black/15 text-white shadow-[0_0_30px_rgba(255,255,255,0.16)]">
                <Sparkles className="size-5" />
              </div>

              <h3 className="text-base font-semibold tracking-normal text-white">
                My Process
              </h3>

              <p className="mt-2 max-w-[124px] text-xs leading-5 text-white/72">
                Clear workflow from idea to final launch
              </p>
            </div>
          </motion.div>

          {/* Step cards */}
          {workSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.number}
                variants={cardVariants}
                transition={{
                  duration: 0.65,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -5,
                  scale: 1.015,
                }}
                className={`group absolute ${step.position} w-[270px] rounded-2xl border border-white/10 bg-white/[0.055] p-5 shadow-[0_18px_58px_rgba(0,0,0,0.25)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff9a3d]/40 hover:bg-white/[0.08]`}
              >
                <div className="absolute -top-4 left-5 rounded-lg border border-[#ff9a3d]/35 bg-[#ff6a00] px-3 py-1.5 text-xs font-bold text-white shadow-[0_10px_30px_rgba(255,106,0,0.35)]">
                  {step.number}
                </div>

                <div className="flex gap-4 pt-3">
                  <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-[#ff9a3d]/25 bg-[#ff6a00]/10 text-[#ff9a3d] shadow-[0_0_22px_rgba(255,106,0,0.14)]">
                    <Icon className="size-5" />
                  </div>

                  <div>
                    <h3 className="text-base font-semibold tracking-[-0.03em] text-white transition-colors duration-300 group-hover:text-[#ff9a3d]">
                      {step.title}
                    </h3>

                    <p className="mt-2 text-xs leading-6 text-white/58 transition-colors duration-300 group-hover:text-white/75">
                      {step.description}
                    </p>
                  </div>
                </div>

                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#ff6a00]/10 blur-3xl" />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Mobile / tablet version */}
        <div className="relative xl:hidden">
          <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
            {workSteps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  variants={cardVariants}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group relative flex min-h-[205px] min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.055] p-5 shadow-[0_18px_55px_rgba(0,0,0,0.25)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff9a3d]/40 hover:bg-white/[0.08] md:min-h-[220px]"
                >
                  <div className="mb-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="grid size-11 place-items-center rounded-xl border border-[#ff9a3d]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
                        <Icon className="size-5" />
                      </div>

                      <span className="rounded-lg border border-[#ff9a3d]/30 bg-[#ff6a00]/15 px-3 py-1 text-xs font-bold text-[#ff9a3d]">
                        {step.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold tracking-normal text-white transition-colors duration-300 group-hover:text-[#ff9a3d]">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-white/58 transition-colors duration-300 group-hover:text-white/75">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
