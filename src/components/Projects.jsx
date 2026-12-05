"use client";

import { ArrowUpRight, Code2, Cpu, Layers } from "lucide-react";
import { GitHubIcon } from "@/components/SocialIcons";
import { motion } from "framer-motion";
import { projects } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const projectVisuals = {
  aangara: {
    icon: Cpu,
    accentLabel: "Energy & Carbon Intelligence",
  },
  sybros: {
    icon: Layers,
    accentLabel: "Streetwear E-Commerce Concept",
  },
  "dsa-journey": {
    icon: Code2,
    accentLabel: "Java Algorithms & Data Structures",
  },
};

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] bg-[#08090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Projects"
          title="Selected work & explorations"
          subtitle="Practical software projects and ongoing engineering journeys."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const visual = projectVisuals[project.id] || {
              icon: Code2,
              accentLabel: project.subtitle,
            };
            const VisualIcon = visual.icon;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#151820] transition-all duration-300 hover:-translate-y-1 hover:border-[#A3E635]/45"
              >
                <div>
                  {/* Subtle visual header */}
                  <div className="relative flex h-36 items-center justify-between overflow-hidden border-b border-white/[0.08] bg-[#111318] px-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#A3E635]/[0.07] blur-2xl transition-opacity group-hover:opacity-100"
                    />
                    <div className="relative z-10">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#151820] px-3 py-1 font-mono text-[11px] text-[#9CA3AF]">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            project.status === "In Development"
                              ? "bg-amber-400"
                              : "bg-[#A3E635]"
                          }`}
                          aria-hidden="true"
                        />
                        {project.status}
                      </span>
                      <p className="mt-3 font-mono text-xs text-[#9CA3AF]">
                        {visual.accentLabel}
                      </p>
                    </div>
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#151820] text-[#A3E635] transition-colors group-hover:border-[#A3E635]/40">
                      <VisualIcon className="h-6 w-6" aria-hidden="true" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-[#F5F5F5]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#9CA3AF]">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Footer: tags + links */}
                <div className="border-t border-white/[0.06] px-6 py-5">
                  <ul className="mb-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-white/[0.06] bg-[#111318] px-2.5 py-1 font-mono text-[11px] text-[#9CA3AF]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#A3E635]/10 px-3.5 py-2 text-xs font-medium text-[#A3E635] transition-colors hover:bg-[#A3E635] hover:text-[#08090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111318] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#A3E635]/50 hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>View Repository</span>
                      </a>
                    )}

                    {!project.liveUrl && !project.githubUrl && (
                      <span className="font-mono text-xs text-[#9CA3AF]">
                        Concept · {project.status}
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
