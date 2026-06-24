"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Layers, Monitor } from "lucide-react";
import SectionTitle from "./SectionTitle";

const projects = [
  {
    number: "01",
    title: "BuySupply E-commerce Platform",
    category: "Full Stack",
    role: "UI Design / Frontend / Backend",
    description:
      "A modern e-commerce platform with customer and dealer flows, product structure, authentication, dashboard logic, and responsive interface.",
    tech: ["Next.js", "Tailwind", "Prisma", "Neon DB", "Auth"],
    liveUrl: "#",
    caseUrl: "#",
  },
  {
    number: "02",
    title: "3D Portfolio Website",
    category: "Frontend",
    role: "Creative Direction / Frontend",
    description:
      "A futuristic portfolio experience with animated sections, 3D-inspired visuals, smooth transitions, and a premium responsive layout.",
    tech: ["Next.js", "Framer Motion", "Tailwind", "Spline"],
    liveUrl: "#",
    caseUrl: "#",
  },
  {
    number: "03",
    title: "Creative Brand Landing Page",
    category: "UI/UX",
    role: "UI Design / Frontend",
    description:
      "A polished landing page concept focused on strong visual hierarchy, clean sections, premium motion, and conversion-friendly layout.",
    tech: ["React", "Tailwind", "Motion", "UI Design"],
    liveUrl: "#",
    caseUrl: "#",
  },
];

export default function SelectedProjectsSection() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-8 overflow-hidden border-t border-white/10 py-14 sm:py-16 md:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-28 top-24 h-72 w-72 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-28 h-80 w-80 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff6a00]/[0.035] blur-3xl" />

      {/* Grid background */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:58px_58px]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <SectionTitle
          label="Selected Projects"
          title="Featured work"
          description="A collection of digital projects focused on clean design, smooth interaction, responsive layouts, and real-world functionality."
        />

        <div className="mt-12 space-y-6 md:space-y-8">
          {projects.map((project, index) => {
            const isReverse = index % 2 !== 0;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 30px 100px rgba(255,106,0,0.14)",
                }}
                className="group relative overflow-hidden rounded-[1.45rem] p-[1px] sm:rounded-[1.8rem]"
              >
                {/* Gradient border */}
                <div className="absolute inset-0 rounded-[1.8rem] bg-[linear-gradient(135deg,rgba(255,255,255,0.13),rgba(255,106,0,0.24),rgba(255,154,61,0.1),rgba(255,255,255,0.08))] opacity-65 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative overflow-hidden rounded-[1.4rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.065),rgba(255,255,255,0.025))] shadow-[0_20px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:rounded-[1.75rem]">
                  {/* Card inner glow */}
                  <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#ff6a00]/0 blur-3xl transition-all duration-500 group-hover:bg-[#ff6a00]/14" />
                  <div className="pointer-events-none absolute -left-20 bottom-0 h-56 w-56 rounded-full bg-[#ff9a3d]/0 blur-3xl transition-all duration-500 group-hover:bg-[#ff9a3d]/10" />

                  <div
                    className={`grid gap-0 lg:grid-cols-2 ${
                      isReverse ? "lg:[&>*:first-child]:order-2" : ""
                    }`}
                  >
                    {/* Project preview */}
                    <div className="relative min-h-[260px] overflow-hidden border-b border-white/10 bg-black/30 p-3 sm:min-h-[330px] sm:p-6 lg:min-h-[420px] lg:border-b-0 lg:border-r lg:border-white/10">
                      <div className="absolute inset-0 opacity-[0.09]">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.8)_1px,transparent_0)] bg-[size:24px_24px]" />
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.025 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="relative h-full min-h-[235px] overflow-hidden rounded-[1.15rem] border border-white/10 bg-[linear-gradient(145deg,rgba(255,106,0,0.14),rgba(255,255,255,0.04),rgba(0,0,0,0.4))] shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_70px_rgba(0,0,0,0.32)] sm:min-h-[290px] sm:rounded-[1.35rem] lg:min-h-[370px]"
                      >
                        {/* Fake browser top */}
                        <div className="flex h-12 items-center gap-2 border-b border-white/10 bg-black/30 px-4">
                          <span className="size-2.5 rounded-full bg-[#ff6a00]" />
                          <span className="size-2.5 rounded-full bg-[#ff9a3d]/70" />
                          <span className="size-2.5 rounded-full bg-white/20" />
                          <div className="ml-3 h-5 flex-1 rounded-full border border-white/10 bg-white/[0.04]" />
                        </div>

                        {/* Mockup content */}
                        <div className="relative p-4 sm:p-6">
                          <div className="mb-5 flex items-center justify-between">
                            <div>
                              <div className="h-3 w-24 rounded-full bg-white/20" />
                              <div className="mt-2 h-2 w-16 rounded-full bg-[#ff6a00]/45" />
                            </div>
                            <div className="grid size-11 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
                              <Monitor className="size-5" />
                            </div>
                          </div>

                          <div className="grid gap-3 sm:grid-cols-5">
                            <div className="sm:col-span-3">
                              <div className="h-24 rounded-2xl border border-white/10 bg-white/[0.055] sm:h-32" />
                              <div className="mt-3 grid grid-cols-3 gap-3">
                                <div className="h-16 rounded-2xl border border-white/10 bg-white/[0.04]" />
                                <div className="h-16 rounded-2xl border border-white/10 bg-[#ff6a00]/10" />
                                <div className="h-16 rounded-2xl border border-white/10 bg-white/[0.04]" />
                              </div>
                            </div>

                            <div className="space-y-3 sm:col-span-2">
                              <div className="h-12 rounded-2xl border border-white/10 bg-white/[0.05]" />
                              <div className="h-12 rounded-2xl border border-white/10 bg-white/[0.035]" />
                              <div className="h-12 rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10" />
                              <div className="h-12 rounded-2xl border border-white/10 bg-white/[0.035]" />
                            </div>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-2">
                            {project.tech.slice(0, 4).map((item) => (
                              <span
                                key={item}
                                className="rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white/45"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#ff6a00] to-transparent opacity-70" />
                      </motion.div>
                    </div>

                    {/* Project content */}
                    <div className="relative flex min-h-[340px] min-w-0 flex-col p-5 sm:min-h-[360px] sm:p-8 lg:p-10">
                      <div className="mb-8 flex items-start justify-between gap-4">
                        <span className="rounded-full border border-[#ff6a00]/25 bg-[#ff6a00]/10 px-3 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#ff9a3d] sm:px-4 sm:tracking-[0.18em]">
                          {project.category}
                        </span>

                        <span className="text-4xl font-semibold tracking-[-0.08em] text-white/[0.08] transition-colors duration-300 group-hover:text-[#ff6a00]/20 sm:text-5xl">
                          {project.number}
                        </span>
                      </div>

                      <div>
                        <div className="mb-4 flex items-center gap-2 text-sm text-white/45">
                          <Layers className="size-4 text-[#ff9a3d]" />
                          <span>{project.role}</span>
                        </div>

                        <h3 className="max-w-xl text-2xl font-semibold tracking-normal text-white transition-colors duration-300 group-hover:text-[#ff9a3d] sm:text-4xl">
                          {project.title}
                        </h3>

                        <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 transition-colors duration-300 group-hover:text-white/75 sm:text-[15px]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-7 flex flex-wrap gap-2">
                        {project.tech.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/55 transition-colors duration-300 group-hover:border-[#ff6a00]/25 group-hover:text-white/75"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex flex-col gap-3 pt-9 sm:flex-row">
                        <a
                          href={project.liveUrl}
                          className="group/link inline-flex items-center justify-center gap-2 rounded-full border border-[#ff6a00]/35 bg-[#ff6a00]/12 px-5 py-3 text-sm font-medium text-[#ff9a3d] transition-all duration-300 hover:border-[#ff9a3d]/60 hover:bg-[#ff6a00]/18"
                        >
                          Live Preview
                          <ExternalLink className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>

                        <a
                          href={project.caseUrl}
                          className="group/link inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-white/65 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                        >
                          Case Study
                          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
