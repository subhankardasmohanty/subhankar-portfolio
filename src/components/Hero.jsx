"use client";

import { ArrowRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import HalftonePortrait from "@/components/HalftonePortrait";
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

      <div className="relative mx-auto max-w-[1380px] px-4 py-16 sm:px-6 sm:py-22 lg:px-10 lg:py-24 xl:px-12">
        <div className="grid items-center gap-8 md:grid-cols-12 md:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          {/* Left column: Intro & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="md:col-span-6 lg:col-span-1"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#A3E635]/20 bg-[#111318] px-3 py-1.5 text-[11px] text-[#9CA3AF] sm:px-3.5 sm:text-xs">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A3E635] sm:h-2 sm:w-2"
                aria-hidden="true"
              />
              <span>Computer Science Undergraduate · Class of 2029</span>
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

          {/* Right column: Halftone dot-matrix portrait */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12, ease: "easeOut" }}
            className="flex justify-center md:col-span-6 md:justify-end lg:col-span-1"
          >
            <HalftonePortrait
              src={siteConfig.profileImage}
              alt={`Black-and-white halftone dotted portrait of ${siteConfig.name}`}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
