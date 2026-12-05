"use client";

import { Code2, Layout, Server, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { skillCategories } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const iconMap = {
  Code2,
  Layout,
  Server,
  Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-white/[0.06] bg-[#111318] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="Technologies & tools I work with"
          subtitle="A growing toolkit across programming, frontend, backend, and everyday development workflows."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = iconMap[category.iconName] || Code2;
            return (
              <motion.article
                key={category.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: "easeOut",
                }}
                className="group rounded-2xl border border-white/[0.08] bg-[#151820] p-6 transition-colors hover:border-[#A3E635]/40"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A3E635]/25 bg-[#A3E635]/10 text-[#A3E635]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5F5F5]">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-[#9CA3AF]">
                  {category.description}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-white/[0.08] bg-[#111318] px-3 py-1.5 font-mono text-xs text-[#F5F5F5] transition-colors group-hover:border-white/[0.14]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
