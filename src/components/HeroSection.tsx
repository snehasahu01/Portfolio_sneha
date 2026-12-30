"use client";

import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { PROFILE } from "@/data/portfolio";

interface HeroSectionProps {
  ready: boolean;
  onViewWork: () => void;
}

export default function HeroSection({ ready, onViewWork }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative z-10 min-h-[125vh] sm:min-h-[135vh] flex flex-col justify-start px-6 sm:px-10 lg:px-16 pt-[46vh] md:pt-0"
    >
      <div className="md:sticky md:top-0 md:h-screen flex flex-col justify-end md:justify-center pb-12 md:pb-0">
        <div className="max-w-2xl space-y-6">
          {/* Reference-inspired monumental cream + crimson headline */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-0.5 select-none"
          >
            <h1 className="font-display uppercase leading-[0.86] text-[#ede6df] text-[clamp(74px,14vw,176px)]">
              {PROFILE.firstName}
            </h1>
            <div className="font-display uppercase leading-[0.86] text-[#9d212c] text-[clamp(62px,11.5vw,148px)]">
              PORTFOLIO
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5 max-w-lg"
          >
            <p className="text-sm sm:text-base font-medium text-[#ede6df]">
              <span className="font-serif-accent text-lg sm:text-xl mr-1.5">
                {PROFILE.fullName}
              </span>
              <span className="text-[#ede6df]/45 mx-1">—</span>
              Data Analyst · ML · Generative AI
            </p>
            <p className="text-sm leading-relaxed text-[#ede6df]/72">
              {PROFILE.shortIntro}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-3.5 pt-2"
          >
            <button
              type="button"
              onClick={onViewWork}
              className="glass-surface inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-medium tracking-wide text-[#ede6df] hover:scale-[1.03] transition-transform cursor-pointer"
            >
              <span>View work</span>
              <ArrowRight className="w-4 h-4 text-[#b3202c]" />
            </button>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#ede6df]/20 bg-black/25 px-5 py-3 text-xs sm:text-sm text-[#ede6df]/90 hover:border-[#ede6df]/45 hover:text-[#ede6df] transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <div className="flex items-center gap-4 pl-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center gap-1.5 text-xs text-[#ede6df]/70 hover:text-[#ede6df] transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex items-center gap-1.5 text-xs text-[#ede6df]/70 hover:text-[#ede6df] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
