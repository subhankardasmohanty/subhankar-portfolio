"use client";

import { ArrowRight, Terminal } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { motion } from "framer-motion";
import { siteConfig, socialLinks } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.06] bg-grid-pattern"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#A3E635]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#111318] px-3.5 py-1.5 text-xs text-[#9CA3AF]">
              <span
                className="h-2 w-2 rounded-full bg-[#A3E635]"
                aria-hidden="true"
              />
              <span>B.Tech CSE &apos;29 · ITER, Bhubaneswar</span>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              {siteConfig.name}
            </h1>

            <p className="mt-4 font-mono text-sm tracking-wide text-[#A3E635] sm:text-base">
              {siteConfig.role}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9CA3AF] sm:text-lg">
              {siteConfig.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#A3E635] px-5 py-3 text-sm font-semibold text-[#08090B] transition-all hover:bg-[#b5f04a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-[#111318] px-5 py-3 text-sm font-medium text-[#F5F5F5] transition-colors hover:border-[#A3E635]/50 hover:bg-[#151820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                Connect
              </span>
              <span className="h-px w-6 bg-white/[0.12]" aria-hidden="true" />
              <a
                href={socialLinks.github.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111318] text-[#9CA3AF] transition-colors hover:border-[#A3E635]/50 hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
              <a
                href={socialLinks.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111318] text-[#9CA3AF] transition-colors hover:border-[#A3E635]/50 hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Animated developer visual element */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Subtle glowing ring behind card */}
              <motion.div
                aria-hidden="true"
                animate={{ opacity: [0.35, 0.65, 0.35] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-[#A3E635]/25 via-transparent to-white/[0.06] blur-md"
              />

              <div className="relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#111318] shadow-2xl">
                {/* Window top bar */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#151820] px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#A3E635]/70" />
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-xs text-[#9CA3AF]">
                    <Terminal className="h-3.5 w-3.5 text-[#A3E635]" />
                    <span>Developer.java</span>
                  </div>
                  <span className="w-8" />
                </div>

                {/* Code snippet body */}
                <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                  <div className="text-[#9CA3AF]">
                    <span className="text-[#A3E635]">public class</span>{" "}
                    <span className="text-[#F5F5F5]">Developer</span> {"{"}
                  </div>
                  <div className="pl-4 text-[#9CA3AF]">
                    String name ={" "}
                    <span className="text-[#A3E635]">
                      &quot;Subhankar&quot;
                    </span>
                    ;
                  </div>
                  <div className="pl-4 text-[#9CA3AF]">
                    String branch ={" "}
                    <span className="text-[#A3E635]">
                      &quot;CSE &apos;29&quot;
                    </span>
                    ;
                  </div>
                  <div className="pl-4 text-[#9CA3AF]">
                    String[] focus = {"{"}
                  </div>
                  <div className="pl-8 text-[#F5F5F5]">
                    &quot;Software Dev&quot;, &quot;DSA&quot;,
                  </div>
                  <div className="pl-8 text-[#F5F5F5]">
                    &quot;Backend&quot;, &quot;AI/ML&quot;
                  </div>
                  <div className="pl-4 text-[#9CA3AF]">{"}"};</div>
                  <div className="mt-2 pl-4 text-[#9CA3AF]">
                    <span className="text-[#A3E635]">void</span>{" "}
                    <span className="text-[#F5F5F5]">build</span>() {"{"}
                  </div>
                  <div className="pl-8 text-[#9CA3AF]">
                    learnContinuously();
                  </div>
                  <div className="pl-8 text-[#9CA3AF]">
                    shipPracticalProjects();
                  </div>
                  <div className="pl-4 text-[#9CA3AF]">{"}"}</div>
                  <div className="text-[#9CA3AF]">{"}"}</div>
                </div>

                {/* Bottom status bar */}
                <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#151820]/70 px-4 py-2.5 font-mono text-[11px] text-[#9CA3AF]">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A3E635]" />
                    Open to learning &amp; building
                  </span>
                  <span className="text-[#A3E635]">Java · JS · Next.js</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
