"use client";

import { Award, Trophy } from "lucide-react";
import { motion } from "framer-motion";
import { achievements } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="border-b border-white/[0.06] bg-[#111318] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Achievements"
          title="Competitions & milestones"
        />

        <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:hidden before:h-[calc(100%-1rem)] before:w-px before:bg-white/[0.08] sm:before:block">
          {achievements.map((item, index) => {
            const Icon = index === 0 ? Trophy : Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: "easeOut",
                }}
                className="relative flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#151820] p-6 transition-colors hover:border-[#A3E635]/40 sm:ml-12"
              >
                {/* Timeline node on sm+ */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[3.35rem] top-7 hidden h-3 w-3 rounded-full border-2 border-[#A3E635] bg-[#08090B] sm:block"
                />

                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#A3E635]/25 bg-[#A3E635]/10 text-[#A3E635]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[#F5F5F5]">
                        {item.title}
                      </h3>
                      <p className="font-mono text-xs text-[#9CA3AF]">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#A3E635]/30 bg-[#A3E635]/10 px-3 py-1 font-mono text-xs font-medium text-[#A3E635]">
                    {item.badge}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#9CA3AF]">
                  {item.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
