"use client";

import { useSyncExternalStore } from "react";
import { ArrowUp, Code2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/SocialIcons";
import { siteConfig, socialLinks } from "@/data/portfolio";

const emptySubscribe = () => () => {};

export default function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => null
  );

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#08090B] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="text-sm font-medium text-[#F5F5F5]">
            {siteConfig.name}
          </p>
          <p className="mt-1 font-mono text-xs text-[#9CA3AF]">
            &copy; {currentYear ?? ""} {siteConfig.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={socialLinks.github.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111318] text-[#9CA3AF] transition-colors hover:border-[#A3E635]/50 hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href={socialLinks.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111318] text-[#9CA3AF] transition-colors hover:border-[#A3E635]/50 hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={socialLinks.leetcode.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LeetCode profile"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#111318] text-[#9CA3AF] transition-colors hover:border-[#A3E635]/50 hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            <Code2 className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#111318] px-3 py-2 font-mono text-xs text-[#9CA3AF] transition-colors hover:border-[#A3E635]/50 hover:text-[#A3E635] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            <span>Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
