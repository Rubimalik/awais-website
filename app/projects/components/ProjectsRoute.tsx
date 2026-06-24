"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { GitBranch, Sparkles } from "lucide-react";
import { projects } from "./projectsData";
import { fadeInUp } from "./animations";
import ProjectCard from "./ProjectCard";

function RouteItem({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const itemRef = useRef<HTMLDivElement | null>(null);
  const isLeft = index % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start 82%", "center 55%"],
  });

  const cardOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const cardY = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const cardX = useTransform(
    scrollYProgress,
    [0, 1],
    isLeft ? [-34, 0] : [34, 0]
  );

  const nodeScale = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const nodeOpacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);
  const branchScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      ref={itemRef}
      className="relative grid min-h-[210px] grid-cols-[42px_1fr] items-center gap-3 md:grid-cols-[minmax(0,1fr)_78px_minmax(0,1fr)] md:gap-0"
    >
      {/* Mobile Node */}
      <motion.div
        style={{ scale: nodeScale, opacity: nodeOpacity }}
        className="relative z-10 flex h-full items-center justify-center md:hidden"
      >
        <div className="relative grid size-10 place-items-center rounded-full border border-[#ff9a3d]/50 bg-black shadow-[0_0_24px_rgba(255,106,0,0.32)]">
          <span className="absolute size-5 rounded-full bg-[#ff6a00]/20 blur-md" />
          <Sparkles className="relative size-4 text-[#ff9a3d]" />
        </div>
      </motion.div>

      {/* Desktop Left Card */}
      <motion.div
        style={{
          opacity: isLeft ? cardOpacity : 0,
          y: cardY,
          x: isLeft ? cardX : 0,
        }}
        className={`hidden md:block ${
          isLeft ? "pr-5" : "pointer-events-none"
        }`}
      >
        {isLeft && <ProjectCard project={project} />}
      </motion.div>

      {/* Desktop Center Node + Branch */}
      <div className="relative hidden h-full items-center justify-center md:flex">
        {isLeft && (
          <motion.div
            style={{
              scaleX: branchScale,
              transformOrigin: "right",
            }}
            className="absolute right-1/2 top-1/2 h-px w-9 -translate-y-1/2 bg-gradient-to-l from-[#ff9a3d] to-transparent"
          />
        )}

        {!isLeft && (
          <motion.div
            style={{
              scaleX: branchScale,
              transformOrigin: "left",
            }}
            className="absolute left-1/2 top-1/2 h-px w-9 -translate-y-1/2 bg-gradient-to-r from-[#ff9a3d] to-transparent"
          />
        )}

        <motion.div
          style={{ scale: nodeScale, opacity: nodeOpacity }}
          className="relative z-10 grid size-10 place-items-center rounded-full border border-[#ff9a3d]/50 bg-black shadow-[0_0_24px_rgba(255,106,0,0.32)]"
        >
          <span className="absolute size-5 rounded-full bg-[#ff6a00]/20 blur-md" />
          <Sparkles className="relative size-4 text-[#ff9a3d]" />
        </motion.div>
      </div>

      {/* Desktop Right Card */}
      <motion.div
        style={{
          opacity: !isLeft ? cardOpacity : 0,
          y: cardY,
          x: !isLeft ? cardX : 0,
        }}
        className={`hidden md:block ${
          !isLeft ? "pl-5" : "pointer-events-none"
        }`}
      >
        {!isLeft && <ProjectCard project={project} />}
      </motion.div>

      {/* Mobile Card */}
      <motion.div
        style={{ opacity: cardOpacity, y: cardY }}
        className="block md:hidden"
      >
        <ProjectCard project={project} />
      </motion.div>
    </motion.div>
  );
}

export default function ProjectsRoute() {
  const routeRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: routeRef,
    offset: ["start 72%", "end 72%"],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.35,
  });

  return (
    <section className="relative z-10">
      {/* Simple Project Map Intro */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto mb-8 flex max-w-[240px] flex-col items-center justify-center text-center sm:mb-10"
      >
        <div className="relative mb-4 grid size-16 place-items-center rounded-2xl border border-[#ff9a3d]/35 bg-[linear-gradient(145deg,rgba(255,106,0,0.10),rgba(255,255,255,0.03))] text-[#ff9a3d] shadow-[inset_0_0_24px_rgba(255,106,0,0.12),0_0_34px_rgba(255,106,0,0.18)]">
          <span className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_top,rgba(255,154,61,0.12),transparent_65%)]" />
          <GitBranch className="relative size-8" />
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d8c0b0]">
          <span className="size-1.5 rounded-full bg-[#ff9a3d]" />
          Project Map
        </span>
      </motion.div>

      {/* Routes Timeline */}
      <div ref={routeRef} className="relative mx-auto max-w-[1050px]">
        {/* Desktop Base Line */}
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-white/10 md:block" />

        {/* Desktop Animated Line */}
        <motion.div
          style={{ scaleY: lineProgress, transformOrigin: "top" }}
          className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-[#ff9a3d] via-[#ff6a00]/70 to-transparent shadow-[0_0_22px_rgba(255,106,0,0.45)] md:block"
        />

        {/* Mobile Base Line */}
        <div className="absolute left-[21px] top-0 h-full w-px bg-white/10 md:hidden" />

        {/* Mobile Animated Line */}
        <motion.div
          style={{ scaleY: lineProgress, transformOrigin: "top" }}
          className="absolute left-[21px] top-0 h-full w-px bg-gradient-to-b from-[#ff9a3d] via-[#ff6a00]/70 to-transparent shadow-[0_0_22px_rgba(255,106,0,0.45)] md:hidden"
        />

        <div className="flex flex-col gap-5 md:gap-7">
          {projects.map((project, index) => (
            <RouteItem key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}