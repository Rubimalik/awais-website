"use client";

import { motion } from "framer-motion";

export default function SectionTitle({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25, margin: "-80px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.32em] text-[#ff8a1f]">
        {label}
      </p>

      <h2 className="max-w-4xl text-3xl font-semibold tracking-normal text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      <p className="mt-4 max-w-2xl text-base leading-8 text-white/55">
        {description}
      </p>
    </motion.div>
  );
}
