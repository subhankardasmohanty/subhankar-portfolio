"use client";

import { ArrowUpRight, Code2, Terminal } from "lucide-react";
import { motion } from "framer-motion";
import { problemSolvingData } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function ProblemSolving() {
  return (
    <section
      id="problem-solving"
      className="border-b border-white/[0.06] bg-[#111318] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Problem Solving"
          title="Data Structures & Algorithms"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid gap-8 rounded-2xl border border-white/[0.08] bg-[#151820] p-6 sm:p-8 lg:grid-cols-12 lg:items-center"
        >
          {/* Metric & CTA */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#A3E635]/30 bg-[#A3E635]/10 px-3 py-1 font-mono text-xs text-[#A3E635]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{problemSolvingData.language}-Based Problem Solving</span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl">
                {problemSolvingData.problemsSolved}
              </span>
              <span className="text-sm font-medium text-[#9CA3AF]">
                {problemSolvingData.platform} problems solved
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF]">
              {problemSolvingData.summary}
            </p>

            <div className="mt-6">
              <a
                href={problemSolvingData.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#A3E635] px-4 py-2.5 text-sm font-semibold text-[#08090B] transition-colors hover:bg-[#b5f04a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
              >
                <span>View LeetCode Profile</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Topics practiced */}
          <div className="rounded-xl border border-white/[0.08] bg-[#111318] p-6 lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#9CA3AF]">
              <Code2 className="h-4 w-4 text-[#A3E635]" aria-hidden="true" />
              <span>Core Topics Practiced in Java</span>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {problemSolvingData.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-[#151820] px-3.5 py-2.5 text-sm text-[#F5F5F5]"
                >
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A3E635]"
                    aria-hidden="true"
                  />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
