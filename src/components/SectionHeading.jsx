"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ index, eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="mb-12"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-widest uppercase text-[#A3E635]">
        <span>{index}</span>
        <span className="h-px w-8 bg-[#A3E635]/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9CA3AF]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
