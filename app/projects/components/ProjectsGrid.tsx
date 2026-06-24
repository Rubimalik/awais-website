"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Grid3X3, Layers } from "lucide-react";
import ProjectCard from "./ProjectCard";
import type { Project } from "./projectsData";

type ProjectsGridProps = {
  projects: Project[];
  activeFilter: string;
};

const filters = [
  { label: "All", value: "all", href: "/projects" },
  { label: "Full Stack", value: "full-stack", href: "/projects?category=full-stack" },
  { label: "Frontend", value: "frontend", href: "/projects?category=frontend" },
  { label: "UI Design", value: "ui-design", href: "/projects?category=ui-design" },
] as const;

const reveal = {
  hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function ProjectsGrid({ projects, activeFilter }: ProjectsGridProps) {
  return (
    <motion.section
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 mt-12"
    >
      <div className="mb-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#ff9a3d]">
            <Layers className="size-4" />
            Project archive
          </span>
          <h2 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
            Explore the gallery
          </h2>
        </div>

        <div className="-mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex min-w-max gap-2 rounded-full border border-white/12 bg-white/[0.045] p-1.5 backdrop-blur-2xl">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;

              return (
                <Link
                  key={filter.value}
                  href={filter.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-[#ff6a00] text-white shadow-[0_12px_32px_rgba(255,106,0,0.28)]"
                      : "text-white/58 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {filter.value === "all" ? <Grid3X3 className="size-4" /> : null}
                  {filter.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.div
            layout
            key={project.slug}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.62,
              ease: [0.22, 1, 0.36, 1],
              delay: index * 0.06,
            }}
            className="h-full"
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>

      {projects.length === 0 ? (
        <div className="rounded-3xl border border-white/12 bg-white/[0.045] p-8 text-center text-sm text-white/60">
          No projects found for this category yet.
        </div>
      ) : null}
    </motion.section>
  );
}
