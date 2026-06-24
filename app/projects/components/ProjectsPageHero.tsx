"use client";

import { motion } from "framer-motion";
import { Grid3X3, Rocket, Sparkles } from "lucide-react";
import ProjectPreviewMockup from "./ProjectPreviewMockup";
import type { Project } from "./projectsData";

type ProjectsPageHeroProps = {
  featuredProject: Project;
  projectCount: number;
};

const reveal = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function ProjectsPageHero({
  featuredProject,
  projectCount,
}: ProjectsPageHeroProps) {
  return (
    <section className="relative z-10 px-1 pt-14 md:pt-4">
      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#ff6a00]/30 bg-[#ff6a00]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[#ff9a3d]">
            <Sparkles className="size-3.5" />
            Projects
          </span>

          <h1 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-normal text-white sm:text-6xl lg:text-7xl">
            Selected work
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-8 text-white/64 sm:text-lg">
            A collection of websites and digital experiences focused on
            responsive layouts, smooth animations, full-stack functionality,
            and polished user experience.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.055] px-4 py-2 text-sm text-white/70">
              <Grid3X3 className="size-4 text-[#ff9a3d]" />
              {projectCount} case studies
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.055] px-4 py-2 text-sm text-white/70">
              <Rocket className="size-4 text-[#ff9a3d]" />
              Responsive builds
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.055] px-4 py-2 text-sm text-white/70">
              <Sparkles className="size-4 text-[#ff9a3d]" />
              Motion polish
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.74,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.08,
          }}
          className="relative"
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[32px] bg-[#ff6a00]/10 blur-3xl" />
          <ProjectPreviewMockup project={featuredProject} />
        </motion.div>
      </div>
    </section>
  );
}
