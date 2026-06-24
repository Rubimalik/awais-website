"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code2, ExternalLink, FolderOpen } from "lucide-react";
import ProjectPreviewMockup from "./ProjectPreviewMockup";
import type { Project } from "./projectsData";

type FeaturedProjectProps = {
  project: Project;
};

const reveal = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function FeaturedProject({ project }: FeaturedProjectProps) {
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== "#");
  const hasCodeUrl = Boolean(project.codeUrl && project.codeUrl !== "#");

  return (
    <motion.section
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mt-12"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff9a3d]">
            Featured project
          </span>
          <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
            Gallery highlight
          </h2>
        </div>
        <span className="rounded-full border border-white/12 bg-white/[0.055] px-4 py-2 text-xs text-white/55">
          Premium showcase
        </span>
      </div>

      <motion.article
        whileHover={{
          y: -6,
          boxShadow: "0 30px 90px rgba(255,106,0,0.18)",
        }}
        className="group relative grid overflow-hidden rounded-[28px] border border-white/15 bg-white/[0.055] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.34)] backdrop-blur-2xl transition-colors duration-300 hover:border-[#ff9a3d]/45 lg:grid-cols-[1.05fr_0.95fr] lg:p-5"
      >
        <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-[#ff6a00]/18 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-8 h-64 w-64 rounded-full bg-[#ff9a3d]/10 blur-3xl" />

        <div className="relative overflow-hidden rounded-[24px]">
          <div className="transition-transform duration-500 group-hover:scale-[1.015]">
            <ProjectPreviewMockup project={project} compact />
          </div>
        </div>

        <div className="relative flex flex-col justify-center px-1 py-7 sm:px-3 lg:px-7 lg:py-6">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ff6a00]/30 bg-[#ff6a00]/10 px-3 py-1.5 text-xs font-medium text-[#ff9a3d]">
              <FolderOpen className="size-3.5" />
              {project.category}
            </span>
            <span className="rounded-full border border-white/12 bg-white/[0.055] px-3 py-1.5 text-xs text-white/55">
              Case study ready
            </span>
          </div>

          <h3 className="text-3xl font-semibold leading-tight text-white sm:text-4xl">
            {project.title}
          </h3>

          <p className="mt-4 text-sm leading-7 text-white/68 sm:text-base sm:leading-8">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/12 bg-black/25 px-3 py-1.5 text-xs text-white/62"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6a00] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_42px_rgba(255,106,0,0.28)] transition-all duration-300 hover:bg-[#ff7a18]"
            >
              View case study
              <ArrowRight className="size-4" />
            </Link>

            {hasLiveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.055] px-5 py-3 text-sm font-semibold text-white/70 transition-all duration-300 hover:border-[#ff9a3d]/50 hover:text-[#ff9a3d]"
              >
                Live Preview
                <ExternalLink className="size-4" />
              </a>
            ) : null}

            {hasCodeUrl ? (
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.055] px-5 py-3 text-sm font-semibold text-white/70 transition-all duration-300 hover:border-[#ff9a3d]/50 hover:text-[#ff9a3d]"
              >
                Source Code
                <Code2 className="size-4" />
              </a>
            ) : null}
          </div>
        </div>
      </motion.article>
    </motion.section>
  );
}
