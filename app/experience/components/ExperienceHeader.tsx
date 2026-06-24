"use client";

import { motion } from "framer-motion";

export default function ExperienceHeader() {
  return (
    <header className="flex items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
      <motion.a
        href="/"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-2xl font-extrabold italic tracking-[0.16em] text-white sm:text-3xl"
      >
        awais<span className="text-[#ff6a00]">.</span>
      </motion.a>

      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1 backdrop-blur-xl md:flex"
      >
        <HeaderLink href="/" label="Home" />
        <HeaderLink href="/experience" label="Experience" active />
        <HeaderLink href="/projects" label="Projects" />
        <HeaderLink href="/contact" label="Contact" />
      </motion.nav>

      <motion.a
        href="/contact"
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12 }}
        className="rounded-full bg-[#ff6a00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_35px_rgba(255,106,0,0.35)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#ff7a18]"
      >
        Hire me
      </motion.a>
    </header>
  );
}

function HeaderLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active?: boolean;
}) {
  return (
    <a
      href={href}
      className={`rounded-full px-5 py-2.5 text-sm transition-all duration-300 ${
        active
          ? "bg-[#2a1608] text-[#ff8a1f]"
          : "text-white/65 hover:bg-white/[0.06] hover:text-white"
      }`}
    >
      {label}
    </a>
  );
}