"use client";

import { motion } from "framer-motion";
import { Mail, Send, MapPin, ExternalLink } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};

const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  return (
    <main className="min-h-screen bg-black px-3 py-4 text-white sm:px-6 sm:py-8">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(255,106,0,0.14),transparent_28%),radial-gradient(circle_at_78%_78%,rgba(255,154,61,0.1),transparent_30%),linear-gradient(135deg,#050505_0%,#0b0705_45%,#120804_100%)]" />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.955, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative mx-auto flex min-h-[calc(100vh-2rem)] w-full max-w-[1320px] items-center sm:min-h-[calc(100vh-4rem)]"
      >
        <div className="relative flex w-full flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[linear-gradient(145deg,rgba(5,5,5,0.97),rgba(11,7,5,0.95)_48%,rgba(18,8,4,0.96))] p-5 shadow-[0_30px_100px_rgba(0,0,0,0.72)] backdrop-blur sm:p-7 lg:h-[680px] lg:p-9">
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
              Let&apos;s Work Together
            </motion.p>
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.78, ease: "easeOut", delay: 0.42 }}
              className="text-4xl font-semibold leading-[0.98] tracking-normal text-white drop-shadow-[0_0_24px_rgba(255,106,0,0.18)] sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Start a Project
            </motion.h1>
            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.72, ease: "easeOut", delay: 0.58 }}
              className="mt-4 max-w-[600px] text-base leading-7 text-[#b8b8b8] sm:text-lg sm:leading-8"
            >
              Have a project in mind? Let&apos;s create something amazing together. Fill out the form below and I&apos;ll get back to you within 24 hours.
            </motion.p>
          </motion.div>
          
          <div className="grid flex-1 gap-8 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.5 }}
              className="flex flex-col justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.7 }}
                className="rounded-3xl border border-white/15 bg-white/[0.055] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl sm:p-8"
              >
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <label htmlFor="name" className="block text-sm font-medium text-white/80">
                      Your Name
                    </label>
                    <motion.input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      whileFocus={{ scale: 1.01, borderColor: "rgba(255,106,0,0.5)" }}
                      transition={{ duration: 0.2 }}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.055] px-4 py-3 text-white placeholder-white/40 backdrop-blur-sm transition-all duration-300 focus:border-[#ff6a00]/50 focus:outline-none focus:ring-1 focus:ring-[#ff6a00]/30"
                      placeholder="John Doe"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="email" className="block text-sm font-medium text-white/80">
                      Your Email
                    </label>
                    <motion.input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      whileFocus={{ scale: 1.01, borderColor: "rgba(255,106,0,0.5)" }}
                      transition={{ duration: 0.2 }}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.055] px-4 py-3 text-white placeholder-white/40 backdrop-blur-sm transition-all duration-300 focus:border-[#ff6a00]/50 focus:outline-none focus:ring-1 focus:ring-[#ff6a00]/30"
                      placeholder="john@example.com"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="block text-sm font-medium text-white/80">
                      Subject
                    </label>
                    <motion.input
                      type="text"
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      whileFocus={{ scale: 1.01, borderColor: "rgba(255,106,0,0.5)" }}
                      transition={{ duration: 0.2 }}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.055] px-4 py-3 text-white placeholder-white/40 backdrop-blur-sm transition-all duration-300 focus:border-[#ff6a00]/50 focus:outline-none focus:ring-1 focus:ring-[#ff6a00]/30"
                      placeholder="Project Inquiry"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="message" className="block text-sm font-medium text-white/80">
                      Your Message
                    </label>
                    <motion.textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      whileFocus={{ scale: 1.01, borderColor: "rgba(255,106,0,0.5)" }}
                      transition={{ duration: 0.2 }}
                      rows={5}
                      className="w-full rounded-xl border border-white/15 bg-white/[0.055] px-4 py-3 text-white placeholder-white/40 backdrop-blur-sm transition-all duration-300 focus:border-[#ff6a00]/50 focus:outline-none focus:ring-1 focus:ring-[#ff6a00]/30 resize-none"
                      placeholder="Tell me about your project..."
                      required
                    />
                  </div>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, boxShadow: "0 18px 48px rgba(255,106,0,0.36)" }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff6a00] to-[#ff9a3d] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_34px_rgba(255,106,0,0.28)] transition-all duration-300 hover:from-[#ff7a18] hover:to-[#ffaa4d]"
                  >
                    <Send className="size-4 transition-transform group-hover:translate-x-1" />
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </motion.div>
            
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.85, ease: "easeOut", delay: 0.6 }}
              className="flex flex-col justify-center space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.8 }}
                className="rounded-3xl border border-white/15 bg-white/[0.055] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl sm:p-8"
              >
                <h3 className="mb-6 text-2xl font-semibold text-white">Contact Information</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="grid size-12 place-items-center rounded-full bg-[#ff6a00]/15 text-[#ff9a3d]">
                      <Mail className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs text-white/60">Email</p>
                      <p className="text-sm font-medium text-white">hello@awais.dev</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="grid size-12 place-items-center rounded-full bg-[#ff6a00]/15 text-[#ff9a3d]">
                      <MapPin className="size-5" />
                    </div>
                    <div>
                      <p className="text-xs text-white/60">Location</p>
                      <p className="text-sm font-medium text-white">Available Worldwide</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 1 }}
                className="rounded-3xl border border-white/15 bg-white/[0.055] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.26)] backdrop-blur-2xl sm:p-8"
              >
                <h3 className="mb-4 text-2xl font-semibold text-white">Connect</h3>
                <div className="flex gap-3">
                  <motion.a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="grid size-12 place-items-center rounded-xl border border-white/15 bg-white/[0.055] text-white/60 transition-colors hover:border-[#ff6a00]/50 hover:text-[#ff9a3d]"
                    aria-label="LinkedIn"
                  >
                    <ExternalLink className="size-5" />
                  </motion.a>
                  <motion.a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="grid size-12 place-items-center rounded-xl border border-white/15 bg-white/[0.055] text-white/60 transition-colors hover:border-[#ff6a00]/50 hover:text-[#ff9a3d]"
                    aria-label="Twitter"
                  >
                    <ExternalLink className="size-5" />
                  </motion.a>
                  <motion.a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="grid size-12 place-items-center rounded-xl border border-white/15 bg-white/[0.055] text-white/60 transition-colors hover:border-[#ff6a00]/50 hover:text-[#ff9a3d]"
                    aria-label="Instagram"
                  >
                    <ExternalLink className="size-5" />
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
