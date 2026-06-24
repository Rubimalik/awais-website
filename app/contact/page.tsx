"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, Sparkles } from "lucide-react";
import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Contact form data:", formData);
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#070707] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(255,122,0,0.14),transparent_24%),radial-gradient(circle_at_88%_12%,rgba(255,122,0,0.18),transparent_22%),radial-gradient(circle_at_80%_85%,rgba(255,122,0,0.10),transparent_26%),linear-gradient(135deg,#050505_0%,#080808_48%,#0d0703_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:78px_78px] opacity-15" />
        <div className="absolute left-1/2 top-0 h-[360px] w-[480px] -translate-x-1/2 rounded-full bg-[#ff7a00]/10 blur-[140px]" />
      </div>

      {/* Header */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-10">
        <motion.a
          href="/"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="group inline-flex items-center"
        >
          <span className="text-3xl font-extrabold tracking-[0.18em] text-white italic">
            awais
            <span className="text-[#ff7a00]">.</span>
          </span>
        </motion.a>

        <motion.nav
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-xl md:flex"
        >
          <HeaderLink href="/" label="Home" />
          <HeaderLink href="/experience" label="Experience" />
          <HeaderLink href="/projects" label="Projects" />
          <HeaderLink href="/contact" label="Contact" active />
        </motion.nav>

        <motion.a
          href="mailto:hello@awais.dev"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="hidden rounded-full bg-[#ff7a00] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_35px_rgba(255,122,0,0.35)] transition-all duration-300 hover:scale-[1.03] hover:bg-[#ff8a1f] sm:inline-flex"
        >
          Hire me
        </motion.a>
      </header>

      <section className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left Content */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-7"
          >
            <motion.div
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-[#ff7a00]/20 bg-[#ff7a00]/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.26em] text-[#ff9b45] backdrop-blur-xl"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Contact
            </motion.div>

            <motion.h1
              variants={item}
              className="max-w-2xl text-4xl font-semibold leading-tight tracking-normal text-white sm:text-6xl sm:leading-[0.95] lg:text-7xl"
            >
              Let&apos;s build your{" "}
              <span className="text-[#ff7a00]">next project</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="max-w-xl text-base leading-8 text-white/60 sm:text-lg"
            >
              If you have a website idea, portfolio project, or design concept,
              send me the details and I&apos;ll help turn it into a modern,
              clean, and high-performance experience.
            </motion.p>

            <motion.div
              variants={item}
              className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1"
            >
              <InfoCard
                icon={<Mail className="h-5 w-5" />}
                title="Email"
                text="hello@awais.dev"
              />
              <InfoCard
                icon={<Phone className="h-5 w-5" />}
                title="Phone"
                text="+92 300 0000000"
              />
              <InfoCard
                icon={<MapPin className="h-5 w-5" />}
                title="Location"
                text="Pakistan"
              />
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.15 }}
              className="relative min-w-0 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5 shadow-[0_25px_100px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:rounded-[2rem] sm:p-8 lg:p-10"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#ff7a00]/60 to-transparent" />
            <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full bg-[#ff7a00]/10 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#ff7a00]/8 blur-3xl" />

            <div className="relative z-10">
              <div className="mb-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#ff7a00]/20 bg-[#ff7a00]/10 px-3 py-1.5 text-xs font-medium text-[#ff9b45]">
                  Send Message
                </div>

                <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl">
                  Tell me about your idea
                </h2>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/50">
                  Fill out the form below and I&apos;ll get back to you with the
                  next step.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 md:grid-cols-2">
                  <InputField
                    label="Your Name"
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <InputField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <InputField
                  label="Subject"
                  name="subject"
                  type="text"
                  placeholder="Website, portfolio, UI/UX..."
                  value={formData.subject}
                  onChange={handleChange}
                />

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm text-white/70"
                  >
                    Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your project details..."
                    rows={7}
                    required
                    className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-sm text-white outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-white/30 focus:border-[#ff7a00]/60 focus:shadow-[0_0_35px_rgba(255,122,0,0.14)]"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ y: -2, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="group mt-3 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#ff7a00] px-6 py-4 text-sm font-semibold text-white shadow-[0_0_35px_rgba(255,122,0,0.28)] transition-all duration-300 hover:bg-[#ff8a1f] hover:shadow-[0_0_45px_rgba(255,122,0,0.36)]"
                >
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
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
          ? "bg-[#2a1a10] text-[#ff9b45] shadow-[inset_0_0_0_1px_rgba(255,122,0,0.15)]"
          : "text-white/70 hover:text-white"
      }`}
    >
      {label}
    </a>
  );
}

function InputField({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-sm text-white/70">
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        className="w-full rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-sm text-white outline-none backdrop-blur-xl transition-all duration-300 placeholder:text-white/30 focus:border-[#ff7a00]/60 focus:shadow-[0_0_35px_rgba(255,122,0,0.14)]"
      />
    </div>
  );
}

function InfoCard({
  icon,
  title,
  text,
}: {
  icon: ReactNode;
  title: string;
  text: string;
}) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 shadow-[0_15px_50px_rgba(0,0,0,0.15)] backdrop-blur-2xl transition-all duration-300 hover:border-[#ff7a00]/30 hover:bg-white/[0.05]"
    >
      <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#ff7a00]/20 bg-[#ff7a00]/10 text-[#ff9b45]">
        {icon}
      </div>

      <div>
        <p className="text-sm text-white/40">{title}</p>
        <p className="mt-1 text-sm font-medium text-white/85">{text}</p>
      </div>
    </motion.div>
  );
}
