"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/#home" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/experience" },
  { label: "Contact", href: "/contact" },
];

const serviceLinks = [
  "Frontend Development",
  "Full Stack Websites",
  "UI/UX Design",
  "Launch & Optimization",
];

const socialLinks = [
  { label: "GitHub", href: "#", icon: GitHubIcon },
  { label: "LinkedIn", href: "#", icon: LinkedInIcon },
  { label: "Instagram", href: "#", icon: InstagramIcon },
  { label: "Facebook", href: "#", icon: FacebookIcon },
];

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.5 2.87 8.32 6.84 9.68.5.1.68-.22.68-.49v-1.9c-2.78.62-3.36-1.21-3.36-1.21-.45-1.19-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.93c.85 0 1.7.12 2.5.35 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.8c0 .27.18.59.69.49A10.15 10.15 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M5.34 8.98H2.67V21h2.67V8.98ZM5.58 5.26A1.55 1.55 0 1 0 2.48 5.25a1.55 1.55 0 0 0 3.1.01ZM21.33 14.08c0-3.23-1.72-5.32-4.52-5.32-1.77 0-2.86.96-3.32 1.88h-.04V8.98h-2.56V21h2.67v-5.95c0-1.57.3-3.08 2.24-3.08 1.9 0 1.93 1.78 1.93 3.18V21h2.67l-.07-6.92Z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.95 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 21v-7.45h2.5l.38-2.9H13.5V8.8c0-.84.23-1.42 1.44-1.42h1.54V4.79a20.7 20.7 0 0 0-2.24-.12c-2.22 0-3.74 1.36-3.74 3.85v2.13H8v2.9h2.5V21h3Z" />
    </svg>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black text-white">
      {/* Background */}
      <div className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#ff6a00]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[#ff9a3d]/10 blur-3xl" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.055]">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.7)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.7)_1px,transparent_1px)] bg-[size:54px_54px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, filter: "blur(5px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, amount: 0.18 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto w-full max-w-6xl px-5 py-14 sm:px-6 md:py-16"
      >
        {/* Top footer */}
        <div className="grid gap-10 border-b border-white/10 pb-10 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.75fr_0.9fr] lg:gap-12">
          {/* Brand */}
          <div className="min-w-0">
            <Link
              href="/#home"
              className="inline-flex items-center text-sm font-semibold tracking-[0.2em] text-[#ff9a3d] transition-colors duration-300 hover:text-white"
            >
              &lt;AWAIS/&gt;
            </Link>

            <h2 className="mt-6 max-w-md text-2xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-3xl">
              Building premium websites with design sense and clean code.
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/55">
              I create responsive, animated, and modern digital experiences
              using UI/UX thinking, frontend development, and full-stack
              functionality.
            </p>

            <div className="mt-6 flex flex-col gap-3 text-sm text-white/55">
              <a
                href="mailto:hello@awais.dev"
                className="inline-flex min-w-0 items-center gap-3 break-all transition-colors duration-300 hover:text-[#ff9a3d]"
              >
                <Mail className="size-4 shrink-0 text-[#ff9a3d]" />
                hello@awais.dev
              </a>

              <div className="inline-flex items-center gap-3">
                <MapPin className="size-4 shrink-0 text-[#ff9a3d]" />
                Available for remote projects
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Navigation
            </h3>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/55 transition-colors duration-300 hover:text-[#ff9a3d]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Services
            </h3>

            <ul className="mt-5 space-y-3">
              {serviceLinks.map((item) => (
                <li key={item} className="text-sm text-white/55">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="min-w-0">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-white/35">
              Let&apos;s Connect
            </h3>

            <p className="mt-5 text-sm leading-7 text-white/55">
              Have a website idea or project in mind? Let&apos;s turn it into a
              clean, modern, and functional experience.
            </p>

            <Link
              href="/contact"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-[#ff6a00]/35 bg-[#ff6a00]/10 px-5 py-3 text-sm font-medium text-[#ff9a3d] transition-all duration-300 hover:border-[#ff9a3d]/60 hover:bg-[#ff6a00]/15"
            >
              Start a project
              <ArrowUpRight className="size-4" />
            </Link>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[0.035] text-white/50 transition-all duration-300 hover:-translate-y-1 hover:border-[#ff6a00]/40 hover:bg-[#ff6a00]/10 hover:text-[#ff9a3d]"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom footer */}
        <div className="flex flex-col gap-4 pt-6 text-sm text-white/38 md:flex-row md:items-center md:justify-between">
          <p>© {currentYear} Awais. All rights reserved.</p>

          <p className="inline-flex flex-wrap items-center gap-2">
            Designed and developed with
            <span className="text-[#ff9a3d]">premium detail</span>
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
