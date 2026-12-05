"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { motion } from "framer-motion";
import { contactData, siteConfig, socialLinks } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Contact() {
  const hasEmail = Boolean(siteConfig.email.address);

  return (
    <section
      id="contact"
      className="border-b border-white/[0.06] bg-[#08090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title={contactData.heading}
          subtitle={contactData.message}
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="grid gap-5 md:grid-cols-3"
        >
          {/* GitHub */}
          <a
            href={socialLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#151820] p-6 transition-all hover:border-[#A3E635]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111318] text-[#F5F5F5] transition-colors group-hover:border-[#A3E635]/40 group-hover:text-[#A3E635]">
                <GitHubIcon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A3E635]" />
            </div>
            <div className="mt-6">
              <h3 className="text-base font-semibold text-[#F5F5F5]">
                {socialLinks.github.label}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
                {socialLinks.github.handle}
              </p>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href={socialLinks.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#151820] p-6 transition-all hover:border-[#A3E635]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#111318] text-[#F5F5F5] transition-colors group-hover:border-[#A3E635]/40 group-hover:text-[#A3E635]">
                <LinkedInIcon className="h-5 w-5" />
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A3E635]" />
            </div>
            <div className="mt-6">
              <h3 className="text-base font-semibold text-[#F5F5F5]">
                {socialLinks.linkedin.label}
              </h3>
              <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
                {socialLinks.linkedin.handle}
              </p>
            </div>
          </a>

          {/* Email (managed via central config) */}
          {hasEmail ? (
            <a
              href={`mailto:${siteConfig.email.address}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#151820] p-6 transition-all hover:border-[#A3E635]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A3E635]/25 bg-[#A3E635]/10 text-[#A3E635]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#9CA3AF] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#A3E635]" />
              </div>
              <div className="mt-6">
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  Email
                </h3>
                <p className="mt-1 break-all font-mono text-xs text-[#9CA3AF]">
                  {siteConfig.email.address}
                </p>
              </div>
            </a>
          ) : (
            <div className="flex flex-col justify-between rounded-2xl border border-dashed border-white/[0.12] bg-[#111318] p-6">
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#151820] text-[#9CA3AF]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="rounded-full border border-white/[0.08] bg-[#151820] px-2.5 py-0.5 font-mono text-[11px] text-[#9CA3AF]">
                  Placeholder
                </span>
              </div>
              <div className="mt-6">
                <h3 className="text-base font-semibold text-[#F5F5F5]">
                  Email
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                  {siteConfig.email.placeholder}
                </p>
                <p className="mt-1 text-xs text-[#9CA3AF]/80">
                  {siteConfig.email.note}
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
