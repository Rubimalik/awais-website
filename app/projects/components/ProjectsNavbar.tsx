"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function ProjectsNavbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative z-30 mb-8 flex items-center justify-between gap-4 px-1 sm:mb-10"
    >
      {/* Logo */}
      <Link
        href="/"
        className="text-3xl font-black italic tracking-[0.16em] text-white sm:text-4xl"
      >
        awais<span className="text-[#ff6a00]">.</span>
      </Link>

      {/* Center Navigation */}
      <div className="hidden items-center rounded-full border border-white/10 bg-white/[0.035] p-1.5 shadow-[0_18px_60px_rgba(0,0,0,0.32)] backdrop-blur-2xl md:flex">
        {navLinks.map((link) => {
          const isActive = link.label === "Projects";

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-7 py-3 text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-[#ff6a00]/20 text-[#ff9a3d] shadow-[inset_0_0_0_1px_rgba(255,106,0,0.08)]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>

      {/* CTA */}
      <Link
        href="/contact"
        className="rounded-full bg-[#ff6a00] px-7 py-3 text-sm font-bold text-white shadow-[0_16px_40px_rgba(255,106,0,0.28)] transition-all duration-300 hover:bg-[#ff7a18] hover:shadow-[0_18px_48px_rgba(255,106,0,0.36)] sm:px-8 sm:text-base"
      >
        Hire me
      </Link>

      {/* Mobile Navigation */}
      <div className="absolute left-1/2 top-[calc(100%+14px)] flex w-[calc(100vw-2rem)] -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-black/75 p-1.5 shadow-[0_18px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl md:hidden">
        {navLinks.map((link) => {
          const isActive = link.label === "Projects";

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-full px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-[#ff6a00]/20 text-[#ff9a3d]"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}