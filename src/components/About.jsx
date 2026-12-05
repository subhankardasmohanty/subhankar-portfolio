"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.06] bg-[#08090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Building fundamentals through practice"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="space-y-5 lg:col-span-7"
          >
            {aboutData.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-[#9CA3AF] sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-5"
          >
            {aboutData.highlights.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/[0.08] bg-[#151820] p-5 transition-colors hover:border-[#A3E635]/40"
              >
                <p className="font-mono text-xs uppercase tracking-wider text-[#A3E635]">
                  {item.label}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-[#F5F5F5]">
                  {item.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
