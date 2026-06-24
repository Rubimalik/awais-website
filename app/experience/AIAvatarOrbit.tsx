"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Code2, FolderOpen, Rocket } from "lucide-react";
import { useEffect, useState } from "react";

type SectionId = "skills" | "experience" | "process";

const sections = [
  {
    id: "skills" as SectionId,
    label: "Skills",
    subLabel: "Tools & stack",
    angle: 0,
    Icon: Code2,
  },
  {
    id: "experience" as SectionId,
    label: "Experience",
    subLabel: "Work journey",
    angle: 120,
    Icon: Briefcase,
  },
  {
    id: "process" as SectionId,
    label: "How I Work",
    subLabel: "My process",
    angle: 240,
    Icon: Rocket,
  },
];

const skillItems = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Responsive UI",
];

const experienceItems = [
  {
    role: "Frontend Developer",
    year: "2023 - Present",
    text: "Creating responsive, animated, and performance-focused websites.",
  },
  {
    role: "UI / Web Designer",
    year: "2022 - 2023",
    text: "Designing modern layouts with clean spacing, hierarchy, and visual flow.",
  },
  {
    role: "Graphic Designer",
    year: "2020 - 2022",
    text: "Working on logos, branding systems, and creative visual assets.",
  },
];

const processItems = [
  {
    number: "01",
    title: "Understand",
    text: "I understand the goal, audience, and visual direction.",
  },
  {
    number: "02",
    title: "Design",
    text: "I create clean layouts with strong spacing and balance.",
  },
  {
    number: "03",
    title: "Build",
    text: "I convert designs into responsive, animated code.",
  },
];

function cleanNumber(value: number) {
  const rounded = Math.round(value * 1000) / 1000;
  return Object.is(rounded, -0) ? 0 : rounded;
}

function getNodePosition(angle: number, radius: number) {
  const radian = ((angle - 90) * Math.PI) / 180;

  const x = cleanNumber(Math.cos(radian) * radius);
  const y = cleanNumber(Math.sin(radian) * radius);

  return {
    left: `calc(50% + ${x}px)`,
    top: `calc(50% + ${y}px)`,
  };
}

export default function AIAvatarOrbit() {
  const [clockStep, setClockStep] = useState(0);
  const [pointerRotation, setPointerRotation] = useState(0);
  const [introComplete, setIntroComplete] = useState(false);

  const activeIndex = clockStep % sections.length;
  const activeSection = sections[activeIndex];

  useEffect(() => {
    const startSpin = setTimeout(() => {
      setPointerRotation(2160);
    }, 650);

    const showPanel = setTimeout(() => {
      setIntroComplete(true);
    }, 4200);

    return () => {
      clearTimeout(startSpin);
      clearTimeout(showPanel);
    };
  }, []);

  useEffect(() => {
    if (!introComplete) return;

    const interval = setInterval(() => {
      setClockStep((prev) => prev + 1);
      setPointerRotation((prev) => prev + 120);
    }, 5000);

    return () => clearInterval(interval);
  }, [introComplete]);

  const handleSectionClick = (index: number) => {
    if (!introComplete || index === activeIndex) return;

    const total = sections.length;
    const forwardSteps = (index - activeIndex + total) % total;

    setClockStep((prev) => prev + forwardSteps);
    setPointerRotation((prev) => prev + forwardSteps * 120);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="grid grid-cols-[0.95fr_1.05fr] items-stretch gap-8"
    >
      {/* Left Clock Without Outer Box */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.15 }}
        className="relative flex h-[620px] min-h-[620px] items-center justify-center overflow-visible"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff7a00]/10 blur-[90px]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/30 blur-3xl" />

        <div className="relative h-[520px] w-[520px] shrink-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff7a00]/10 blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.25 }}
            className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ff7a00]/25 shadow-[0_0_45px_rgba(255,122,0,0.08)]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.35 }}
            className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.45 }}
            className="absolute left-1/2 top-1/2 h-[195px] w-[195px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10"
          />

          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(
            (degree, index) => {
              const pos = getNodePosition(degree, 180);

              return (
                <motion.span
                  key={degree}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, delay: 0.55 + index * 0.025 }}
                  className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/20"
                  style={{
                    left: pos.left,
                    top: pos.top,
                  }}
                />
              );
            },
          )}

          <div className="absolute left-1/2 top-1/2 z-20 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2">
            <motion.div
              initial={{ opacity: 0, rotate: 0 }}
              animate={{ opacity: 1, rotate: pointerRotation }}
              transition={{
                opacity: { duration: 0.4, delay: 0.6 },
                rotate: {
                  duration: introComplete ? 0.9 : 3.2,
                  ease: introComplete ? "easeInOut" : [0.16, 0.95, 0.18, 1],
                },
              }}
              className="relative h-full w-full"
              style={{ transformOrigin: "center center" }}
            >
              <div className="absolute left-1/2 top-0 h-[180px] w-[4px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#ff9b45] via-[#ff7a00] to-transparent shadow-[0_0_26px_rgba(255,122,0,0.75)]">
                <div className="absolute -top-2 left-1/2 h-5 w-5 -translate-x-1/2 rounded-full border border-[#ffb067]/70 bg-[#ff7a00] shadow-[0_0_24px_rgba(255,122,0,0.8)]" />
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.5 }}
            className="absolute left-1/2 top-1/2 z-30 grid h-24 w-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-[#ff7a00]/30 bg-[#101010] shadow-[0_0_45px_rgba(255,122,0,0.18)]"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.2, repeat: Infinity }}
              className="grid h-14 w-14 place-items-center rounded-full bg-[#ff7a00] text-lg font-bold text-white shadow-[0_0_26px_rgba(255,122,0,0.65)]"
            >
              A
            </motion.div>
          </motion.div>

          {sections.map((section, index) => {
            const isActive = activeIndex === index && introComplete;
            const Icon = section.Icon;
            const pos = getNodePosition(section.angle, 190);

            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleSectionClick(index)}
                className="absolute z-40 -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
                style={{
                  left: pos.left,
                  top: pos.top,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.92 }}
                  animate={{
                    opacity: 1,
                    y: isActive ? -4 : 0,
                    scale: isActive ? 1.06 : 1,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: 0.75 + index * 0.12,
                  }}
                  className={`min-w-[135px] rounded-2xl border px-3.5 py-3 text-left backdrop-blur-xl transition-all duration-300 ${
                    isActive
                      ? "border-[#ff7a00]/50 bg-[#ff7a00]/15 shadow-[0_0_35px_rgba(255,122,0,0.22)]"
                      : "border-white/10 bg-[#101010]/85 shadow-[0_12px_40px_rgba(0,0,0,0.28)] hover:border-[#ff7a00]/25"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`grid h-10 w-10 place-items-center rounded-xl border transition-all duration-300 ${
                        isActive
                          ? "border-[#ff7a00]/40 bg-[#ff7a00]/18 text-[#ff9b45]"
                          : "border-white/10 bg-black/30 text-white/70"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </span>

                    <span>
                      <span className="block text-sm font-semibold text-white">
                        {section.label}
                      </span>
                      <span className="block text-xs text-white/40">
                        {section.subLabel}
                      </span>
                    </span>
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Right Fixed Panel */}
      <div className="h-[620px] min-h-[620px]">
        <AnimatePresence mode="wait">
          {introComplete ? (
            <motion.div
              key={activeSection.id}
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.985 }}
              transition={{ duration: 0.42 }}
              className="h-full"
            >
              {activeSection.id === "skills" && <SkillsPanel />}
              {activeSection.id === "experience" && <ExperiencePanel />}
              {activeSection.id === "process" && <ProcessPanel />}
            </motion.div>
          ) : (
            <motion.div
              key="loading-panel"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.45, delay: 0.8 }}
              className="flex h-full items-center justify-center rounded-[2rem] border border-white/10 bg-[#0d0d0d]/80 p-8 shadow-[0_25px_100px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
            >
              <div className="text-center">
                <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-2 border-white/10 border-t-[#ff7a00]" />
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#ff9b45]">
                  Loading Journey
                </p>
                <p className="mt-3 text-sm text-white/45">
                  Preparing interactive sections...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function PanelShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full min-h-[620px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d0d0d]/88 p-8 shadow-[0_25px_100px_rgba(0,0,0,0.4)] backdrop-blur-2xl">
      {children}
    </div>
  );
}

function PanelHeader({
  icon,
  label,
  title,
  description,
}: {
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="h-[172px] shrink-0">
      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#ff7a00]/20 bg-[#ff7a00]/10 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-[#ff9b45]">
        {icon}
        {label}
      </div>

      <h2 className="max-w-[430px] text-[34px] font-semibold leading-[1.04] tracking-[-0.055em] text-white">
        {title}
      </h2>

      <p className="mt-4 max-w-[440px] text-sm leading-7 text-white/55">
        {description}
      </p>
    </div>
  );
}

function SkillsPanel() {
  return (
    <PanelShell>
      <PanelHeader
        icon={<Code2 className="h-4 w-4" />}
        label="Skills"
        title="Modern tools for premium websites"
        description="A focused stack for clean UI, smooth animation, responsive layout, and frontend performance."
      />

      <div className="grid flex-1 grid-cols-2 content-center gap-4">
        {skillItems.map((skill) => (
          <motion.div
            key={skill}
            whileHover={{ y: -4 }}
            className="group rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:border-[#ff7a00]/35 hover:bg-[#ff7a00]/10"
          >
            <div className="mb-4 h-1.5 w-10 rounded-full bg-[#ff7a00] shadow-[0_0_18px_rgba(255,122,0,0.5)]" />
            <p className="text-sm font-medium text-white/80 group-hover:text-white">
              {skill}
            </p>
          </motion.div>
        ))}
      </div>
    </PanelShell>
  );
}

function ExperiencePanel() {
  return (
    <PanelShell>
      <PanelHeader
        icon={<Briefcase className="h-4 w-4" />}
        label="Experience"
        title="Creative & development journey"
        description="A quick overview of my design and frontend experience."
      />

      <div className="flex flex-1 flex-col justify-center gap-4">
        {experienceItems.map((item, index) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:border-[#ff7a00]/30 hover:bg-white/[0.055]"
          >
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-lg font-semibold text-white">{item.role}</h3>

              <span className="w-fit shrink-0 rounded-full border border-[#ff7a00]/20 bg-[#ff7a00]/10 px-3 py-1 text-xs text-[#ff9b45]">
                {item.year}
              </span>
            </div>

            <p className="mt-3 text-sm leading-7 text-white/55">{item.text}</p>
          </motion.div>
        ))}
      </div>
    </PanelShell>
  );
}

function ProcessPanel() {
  return (
    <PanelShell>
      <PanelHeader
        icon={<FolderOpen className="h-4 w-4" />}
        label="How I Work"
        title="Simple process, polished results"
        description="A clear workflow that keeps the design clean, consistent, and easy to build."
      />

      <div className="grid flex-1 grid-cols-3 content-center gap-4">
        {processItems.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="relative flex min-h-[220px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition-all duration-300 hover:border-[#ff7a00]/30 hover:bg-[#ff7a00]/10"
          >
            <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#ff7a00]/12 blur-2xl" />

            <div className="relative z-10 flex h-full flex-col">
              <span className="text-4xl font-semibold leading-none text-[#ff7a00]/45">
                {step.number}
              </span>

              <h3 className="mt-6 text-base font-semibold leading-tight text-white">
                {step.title}
              </h3>

              <p className="mt-3 text-[13px] leading-6 text-white/55">
                {step.text}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </PanelShell>
  );
}
