"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Code2, ExternalLink, FolderOpen } from "lucide-react";
import type { Project } from "./projectsData";

type ProjectCardProps = {
  project: Project;
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const hasLiveUrl = Boolean(project.liveUrl && project.liveUrl !== "#");
  const hasCodeUrl = Boolean(project.codeUrl && project.codeUrl !== "#");

  return (
    <motion.div
      whileHover={{
        y: -5,
        boxShadow: "0 20px 56px rgba(255,106,0,0.16)",
      }}
      className="group relative flex h-full min-h-[210px] w-full flex-col overflow-hidden rounded-[22px] border border-white/15 bg-white/[0.055] p-4 shadow-[0_16px_48px_rgba(0,0,0,0.24)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff9a3d]/45 sm:p-5"
    >
      <div className="pointer-events-none absolute -right-14 -top-14 h-28 w-28 rounded-full bg-[#ff6a00]/15 blur-2xl" />

      <div className="relative mb-3 flex items-start justify-between gap-3">
        <div className="grid size-12 shrink-0 place-items-center rounded-xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
          <FolderOpen className="size-6" />
        </div>

        <div className="flex shrink-0 gap-2">
          {hasLiveUrl ? (
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="grid size-9 place-items-center rounded-xl border border-white/15 bg-white/[0.055] text-white/60 transition-colors hover:border-[#ff9a3d]/50 hover:text-[#ff9a3d]"
              aria-label={`${project.title} live demo`}
            >
              <ExternalLink className="size-4" />
            </motion.a>
          ) : null}

          {hasCodeUrl ? (
            <motion.a
              href={project.codeUrl}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="grid size-9 place-items-center rounded-xl border border-white/15 bg-white/[0.055] text-white/60 transition-colors hover:border-[#ff9a3d]/50 hover:text-[#ff9a3d]"
              aria-label={`${project.title} source code`}
            >
              <Code2 className="size-4" />
            </motion.a>
          ) : null}
        </div>
      </div>

      <span className="relative mb-2 inline-flex w-fit rounded-full border border-[#ff6a00]/30 bg-[#ff6a00]/10 px-3 py-1 text-[11px] font-medium text-[#ff9a3d]">
        {project.category}
      </span>

      <h3 className="relative mb-2 text-lg font-semibold text-white transition-colors group-hover:text-[#ff9a3d] sm:text-xl">
        {project.title}
      </h3>

      <p className="relative mb-3 text-sm leading-6 text-white/70">
        {project.description}
      </p>

      <div className="relative mb-4 flex flex-wrap gap-1.5">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/15 bg-white/[0.055] px-2.5 py-1 text-[11px] text-white/60"
          >
            {tech}
          </span>
        ))}
      </div>

      <motion.div
        whileHover={{ x: 4 }}
        className="relative mt-auto inline-flex w-fit items-center gap-2 text-sm font-medium text-[#ff9a3d] transition-colors hover:text-white"
      >
        <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-2">
          View details
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
