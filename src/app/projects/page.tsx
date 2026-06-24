"use client";

import { motion, AnimatePresence } from "framer-motion";
import { FolderOpen, ExternalLink, ArrowRight } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const categories = ["All", "Logo Design", "Branding", "Web Design", "UI/UX"];

const projects = [
  {
    title: "TechFlow Brand Identity",
    category: "Branding",
    description: "Complete brand identity design including logo, color palette, typography, and brand guidelines for a tech startup.",
    technologies: ["Illustrator", "Figma", "Brand Strategy"],
    image: null,
  },
  {
    title: "Minimalist Logo Collection",
    category: "Logo Design",
    description: "A series of clean, minimalist logos for various clients across different industries, focusing on simplicity and memorability.",
    technologies: ["Illustrator", "Vector Art"],
    image: null,
  },
  {
    title: "E-Commerce Dashboard UI",
    category: "UI/UX",
    description: "User interface design for an e-commerce analytics dashboard with data visualization and intuitive navigation.",
    technologies: ["Figma", "Prototyping", "User Research"],
    image: null,
  },
  {
    title: "Restaurant Website",
    category: "Web Design",
    description: "Modern, responsive website design for a high-end restaurant featuring menu displays, reservations, and gallery.",
    technologies: ["Figma", "Responsive Design", "Webflow"],
    image: null,
  },
  {
    title: "Fitness App Interface",
    category: "UI/UX",
    description: "Mobile app interface design for a fitness tracking application with workout plans, progress tracking, and social features.",
    technologies: ["Figma", "Mobile Design", "Prototyping"],
    image: null,
  },
  {
    title: "Corporate Rebrand",
    category: "Branding",
    description: "Complete rebrand for a corporate client including logo redesign, brand guidelines, and marketing materials.",
    technologies: ["Illustrator", "Photoshop", "Brand Strategy"],
    image: null,
  },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <main className="min-h-screen bg-black px-3 py-4 text-white sm:px-6 sm:py-8">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(255,106,0,0.14),transparent_28%),radial-gradient(circle_at_78%_78%,rgba(255,154,61,0.1),transparent_30%),linear-gradient(135deg,#050505_0%,#0b0705_45%,#120804_100%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.955, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[1320px] items-center sm:min-h-[calc(100vh-4rem)]"
      >
        <div className="relative flex w-full flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(145deg,rgba(5,5,5,0.97),rgba(11,7,5,0.95)_48%,rgba(18,8,4,0.96))] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.72)] backdrop-blur sm:p-7 lg:p-9">
          <div className="pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-[#ff6a00]/22 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-36 left-12 h-80 w-80 rounded-full bg-[#ff9a3d]/10 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 rounded-[28px] bg-[linear-gradient(120deg,rgba(255,255,255,0.105),transparent_26%,transparent_74%,rgba(255,106,0,0.07))]" />

          <motion.div
            initial={{ opacity: 0, y: -22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.12 }}
            className="mb-8 lg:mb-12"
          >
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.65, ease: "easeOut", delay: 0.28 }}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-[#ff9a3d] sm:text-sm"
            >
              Creative Portfolio
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.78, ease: "easeOut", delay: 0.42 }}
              className="text-4xl font-semibold leading-[0.98] tracking-normal text-white drop-shadow-[0_0_24px_rgba(255,106,0,0.18)] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Selected Projects
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.72, ease: "easeOut", delay: 0.58 }}
              className="mt-4 max-w-[600px] text-base leading-7 text-[#b8b8b8] sm:text-lg sm:leading-8"
            >
              A curated collection of my design work, showcasing creativity across branding, UI/UX, and web design projects.
            </motion.p>
          </motion.div>

          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mb-8 flex flex-wrap gap-3"
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-[#ff6a00] to-[#ff9a3d] text-white shadow-[0_8px_24px_rgba(255,106,0,0.28)]"
                    : "border border-white/15 bg-white/[0.055] text-white/70 hover:border-[#ff6a00]/50 hover:text-[#ff9a3d]"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <motion.div
            layout
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="wait">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={`${project.category}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{
                    y: -8,
                    rotateX: 2,
                    rotateY: 2,
                    boxShadow: "0 24px 68px rgba(255,106,0,0.18)",
                  }}
                  className="group relative rounded-3xl border border-white/15 bg-white/[0.055] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff6a00]/40 sm:p-8"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div className="mb-4 flex items-start justify-between">
                    <div className="grid size-14 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
                      <FolderOpen className="size-7" />
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/[0.055] text-white/60 transition-colors hover:border-[#ff6a00]/50 hover:text-[#ff9a3d]"
                      aria-label="View project"
                    >
                      <ExternalLink className="size-5" />
                    </motion.button>
                  </div>

                  <span className="mb-2 inline-block rounded-full border border-[#ff6a00]/30 bg-[#ff6a00]/10 px-3 py-1 text-xs font-medium text-[#ff9a3d]">
                    {project.category}
                  </span>

                  <h3 className="mb-3 text-xl font-semibold text-white group-hover:text-[#ff9a3d] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mb-4 text-sm leading-6 text-white/70 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 bg-white/[0.055] px-2.5 py-1 text-xs text-white/60"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <motion.a
                    href="#"
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#ff9a3d] transition-colors hover:text-white"
                  >
                    View Project
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </motion.a>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.65, ease: "easeOut", delay: 1.2 }}
            className="mt-12 rounded-3xl border border-white/15 bg-gradient-to-br from-[#ff6a00]/10 to-[#ff9a3d]/5 p-8 text-center shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl"
          >
            <h3 className="mb-3 text-2xl font-semibold text-white">
              Interested in collaborating?
            </h3>
            <p className="mb-6 max-w-[500px] mx-auto text-sm leading-6 text-white/80">
              I&apos;m always open to discussing new design projects, creative ideas, or opportunities to bring your vision to life.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#ff6a00] to-[#ff9a3d] px-8 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(255,106,0,0.28)] transition-all duration-300 hover:from-[#ff7a18] hover:to-[#ffaa4d]"
            >
              Let&apos;s Create Together
              <ArrowRight className="size-4" />
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
}
