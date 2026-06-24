"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, ExternalLink, Palette, Layers, PenTool, Layout, Image as ImageIcon, MousePointer2 } from "lucide-react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const experiences = [
  {
    title: "Senior Graphic Designer",
    company: "Creative Studio",
    period: "2022 - Present",
    description: "Leading creative direction for brand identities, marketing campaigns, and digital experiences. Mentoring junior designers and establishing design systems.",
    technologies: ["Adobe Creative Suite", "Figma", "Brand Strategy", "Motion Design"],
  },
  {
    title: "UI/UX Designer",
    company: "Digital Agency",
    period: "2020 - 2022",
    description: "Designed user interfaces and experiences for web and mobile applications. Conducted user research, created wireframes, and delivered high-fidelity prototypes.",
    technologies: ["Figma", "Sketch", "Prototyping", "User Research"],
  },
  {
    title: "Junior Designer",
    company: "Design Agency",
    period: "2019 - 2020",
    description: "Created visual assets for social media, print materials, and digital campaigns. Collaborated with senior designers on brand projects.",
    technologies: ["Photoshop", "Illustrator", "InDesign", "Social Media"],
  },
];

const skillCategories = [
  {
    title: "Graphic Design",
    icon: Palette,
    skills: ["Logo Design", "Branding", "Print Design", "Typography"],
    level: 95,
  },
  {
    title: "UI/UX Design",
    icon: Layout,
    skills: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    level: 90,
  },
  {
    title: "Web Design",
    icon: Layers,
    skills: ["Responsive Design", "Landing Pages", "Dashboard UI", "Mobile First"],
    level: 88,
  },
  {
    title: "Motion Design",
    icon: MousePointer2,
    skills: ["Animation", "Micro-interactions", "Video Editing", "After Effects"],
    level: 82,
  },
  {
    title: "Illustration",
    icon: PenTool,
    skills: ["Vector Art", "Digital Painting", "Icon Design", "Character Design"],
    level: 85,
  },
  {
    title: "Photo Editing",
    icon: ImageIcon,
    skills: ["Retouching", "Color Grading", "Compositing", "Lightroom"],
    level: 80,
  },
];

export default function ExperiencePage() {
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
              My Creative Journey
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.78, ease: "easeOut", delay: 0.42 }}
              className="text-4xl font-semibold leading-[0.98] tracking-normal text-white drop-shadow-[0_0_24px_rgba(255,106,0,0.18)] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Experience & Skills
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.72, ease: "easeOut", delay: 0.58 }}
              className="mt-4 max-w-[600px] text-base leading-7 text-[#b8b8b8] sm:text-lg sm:leading-8"
            >
              A timeline of my professional journey in design, showcasing my growth and expertise across various creative disciplines.
            </motion.p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.5 }}
              className="space-y-6"
            >
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  initial="hidden"
                  animate="visible"
                  transition={{ duration: 0.65, ease: "easeOut", delay: 0.6 + index * 0.15 }}
                  whileHover={{
                    y: -4,
                    boxShadow: "0 20px 58px rgba(255,106,0,0.16)",
                  }}
                  className="group relative rounded-3xl border border-white/15 bg-white/[0.055] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff6a00]/30 sm:p-8"
                >
                  {index !== experiences.length - 1 && (
                    <div className="absolute left-[2.2rem] top-[4.5rem] h-[calc(100%-2rem)] w-px bg-gradient-to-b from-[#ff6a00]/50 to-transparent sm:left-[2.8rem]" />
                  )}

                  <div className="flex items-start gap-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-2xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d] sm:size-14">
                      <Briefcase className="size-5 sm:size-6" />
                    </div>
                    <div className="flex-1">
                      <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                        <h3 className="text-xl font-semibold text-white sm:text-2xl">
                          {exp.title}
                        </h3>
                        <span className="text-sm text-[#ff9a3d] sm:text-base">
                          @ {exp.company}
                        </span>
                      </div>
                      <div className="mb-3 flex items-center gap-2 text-sm text-white/60">
                        <Calendar className="size-4" />
                        <span>{exp.period}</span>
                      </div>
                      <p className="mb-4 text-sm leading-6 text-white/80 sm:text-base">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#ff6a00]/30 bg-[#ff6a00]/10 px-3 py-1 text-xs font-medium text-[#ff9a3d]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.6 }}
              className="space-y-4"
            >
              <h3 className="mb-6 text-2xl font-semibold text-white">Skills & Expertise</h3>
              {skillCategories.map((category, index) => (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  whileHover={{
                    y: -2,
                    boxShadow: "0 16px 48px rgba(255,106,0,0.12)",
                  }}
                  className="group rounded-2xl border border-white/15 bg-white/[0.055] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.26)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff6a00]/30"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <div className="grid size-10 place-items-center rounded-xl border border-[#ff6a00]/25 bg-[#ff6a00]/10 text-[#ff9a3d]">
                      <category.icon className="size-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white">{category.title}</h4>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${category.level}%` }}
                          transition={{ duration: 1, delay: 0.8 + index * 0.1, ease: "easeOut" }}
                          className="h-full rounded-full bg-gradient-to-r from-[#ff6a00] to-[#ff9a3d]"
                        />
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#ff9a3d]">{category.level}%</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/15 bg-white/[0.03] px-2.5 py-1 text-xs text-white/70"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.65, ease: "easeOut", delay: 1.4 }}
            className="mt-8 rounded-3xl border border-white/15 bg-gradient-to-br from-[#ff6a00]/10 to-[#ff9a3d]/5 p-6 shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl sm:p-8"
          >
            <h4 className="mb-3 text-lg font-semibold text-white">
              Open to Creative Collaborations
            </h4>
            <p className="mb-4 text-sm leading-6 text-white/80">
              I&apos;m always interested in hearing about new creative projects and opportunities. Whether you have a design challenge or just want to connect, feel free to reach out!
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#ff9a3d] transition-colors hover:text-white"
            >
              Let&apos;s create something amazing
              <ExternalLink className="size-4" />
            </a>
          </motion.div>
        </div>
      </motion.div>
    </main>
  );
}
