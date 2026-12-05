"use client";

import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { educationData } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Education() {
  return (
    <section
      id="education"
      className="border-b border-white/[0.06] bg-[#08090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic background"
        />

        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="rounded-2xl border border-white/[0.08] bg-[#151820] p-6 transition-colors hover:border-[#A3E635]/40 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#A3E635]/25 bg-[#A3E635]/10 text-[#A3E635]">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-[#F5F5F5]">
                  {educationData.degree}
                </h3>
                <p className="mt-1 text-base font-medium text-[#A3E635]">
                  {educationData.branch}
                </p>
                <p className="mt-2 text-sm text-[#9CA3AF]">
                  {educationData.institution}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 sm:flex-col sm:items-end">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#F5F5F5]">
                <Calendar className="h-3.5 w-3.5 text-[#A3E635]" aria-hidden="true" />
                <span>Expected Graduation: {educationData.expectedGraduation}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#9CA3AF]">
                <MapPin className="h-3.5 w-3.5 text-[#A3E635]" aria-hidden="true" />
                <span>{educationData.location}</span>
              </span>
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
