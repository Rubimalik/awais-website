"use client";

import { motion } from "framer-motion";
import { Code2, Layout, Palette, Rocket } from "lucide-react";
import SectionTitle from "./SectionTitle";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    tag: "React / Next.js",
    description:
      "Modern, responsive, and animated interfaces built with React, Next.js, Tailwind CSS, and clean component structure.",
    icon: Layout,
  },
  {
    number: "02",
    title: "Full Stack Websites",
    tag: "Backend / Database",
    description:
      "Complete websites with frontend, backend logic, database flow, authentication, dashboards, and deployment support.",
    icon: Code2,
  },
  {
    number: "03",
    title: "UI/UX Design",
    tag: "Design Systems",
    description:
      "Clean layouts, strong visual hierarchy, smooth user experience, and polished design systems for digital products.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Launch & Optimization",
    tag: "SEO / Deploy",
    description:
      "Performance checks, responsive testing, SEO basics, smooth animations, and final deployment-ready polish.",
    icon: Rocket,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative scroll-mt-8 overflow-hidden border-t border-white/10 py-14 sm:py-16 md:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-28 top-20 h-72 w-72 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-10 h-72 w-72 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6a00]/[0.045] blur-3xl" />

      {/* Subtle grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:54px_54px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <SectionTitle
          label="Services"
          title="What I can build"
          description="From clean interfaces to complete full-stack websites, I create digital experiences that look premium and work smoothly."
        />

        {/* Skill core */}
        <motion.div
          initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 flex w-full max-w-[520px] items-center justify-center"
        >
          <div className="absolute h-28 w-28 rounded-full border border-[#ff6a00]/20 bg-[#ff6a00]/10 blur-2xl" />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
            className="absolute h-28 w-28 rounded-full border border-dashed border-[#ff9a3d]/35"
          />

          <div className="relative overflow-hidden rounded-full border border-white/10 bg-black/40 px-6 py-3 shadow-[0_0_40px_rgba(255,106,0,0.16)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-[#ff6a00]/10 via-white/[0.04] to-[#ff9a3d]/10" />
            <p className="relative text-center text-xs font-medium uppercase tracking-[0.28em] text-white/70">
              Design + Code + Launch
            </p>
          </div>
        </motion.div>

        {/* Services cards */}
        <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 28px 90px rgba(255,106,0,0.16)",
                }}
                className="group relative min-h-[280px] overflow-hidden rounded-[1.45rem] p-[1px] sm:min-h-[300px] sm:rounded-[1.7rem]"
              >
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-[1.7rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,106,0,0.18),rgba(255,154,61,0.08),rgba(255,255,255,0.08))] opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex h-full min-h-[280px] flex-col overflow-hidden rounded-[1.4rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.065),rgba(255,255,255,0.025))] p-5 shadow-[0_18px_58px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition-all duration-300 group-hover:border-[#ff6a00]/40 group-hover:bg-white/[0.07] sm:min-h-[300px] sm:rounded-[1.65rem] sm:p-6">
                  {/* Card background details */}
                  <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#ff6a00]/0 blur-3xl transition-all duration-500 group-hover:bg-[#ff6a00]/18" />
                  <div className="pointer-events-none absolute inset-0 opacity-[0.08]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.75)_1px,transparent_0)] bg-[size:22px_22px]" />
                  </div>

                  {/* Top row */}
                  <div className="relative z-10 flex items-start justify-between gap-4">
                    <motion.div
                      whileHover={{ rotate: -6, scale: 1.04 }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 18,
                      }}
                      className="grid size-14 shrink-0 place-items-center rounded-2xl border border-[#ff6a00]/30 bg-[#ff6a00]/10 text-[#ff9a3d] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_0_28px_rgba(255,106,0,0.18)]"
                    >
                      <Icon className="size-6" />
                    </motion.div>

                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-white/35 transition-colors duration-300 group-hover:border-[#ff6a00]/30 group-hover:text-[#ff9a3d]">
                      {service.number}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 mt-7">
                    <span className="inline-flex rounded-full border border-[#ff6a00]/20 bg-[#ff6a00]/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#ff9a3d]">
                      {service.tag}
                    </span>

                    <h3 className="mt-4 text-xl font-semibold tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-[#ff9a3d] sm:text-2xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-white/60 transition-colors duration-300 group-hover:text-white/75">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom CTA */}
                  <div className="relative z-10 mt-auto pt-7">
                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-sm font-medium text-white/45 transition-colors duration-300 group-hover:text-white/75">
                        Explore service
                      </span>

                      <motion.span
                        initial={false}
                        className="text-lg text-[#ff9a3d]"
                        whileHover={{ x: 4 }}
                      >
                        -&gt;
                      </motion.span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#ff6a00] to-transparent opacity-60" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
