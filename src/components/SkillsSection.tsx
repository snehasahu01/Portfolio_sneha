"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, BarChart3, BrainCircuit, Wrench } from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory, type SkillLevel } from "@/data/portfolio";

const CATEGORY_ICONS: Record<SkillCategory["id"], React.ReactNode> = {
  programming: <Code2 className="w-4 h-4" />,
  analytics: <BarChart3 className="w-4 h-4" />,
  ml: <BrainCircuit className="w-4 h-4" />,
  tools: <Wrench className="w-4 h-4" />,
};

const LEVEL_STYLES: Record<SkillLevel, string> = {
  Intermediate: "text-[#ede6df] border-[#b3202c]/60 bg-[#9d212c]/25",
  Familiar: "text-[#ede6df]/85 border-[#ede6df]/25 bg-white/5",
  Basic: "text-[#ede6df]/70 border-[#ede6df]/15 bg-black/25",
};

export default function SkillsSection() {
  const [activeId, setActiveId] = useState<SkillCategory["id"]>("programming");
  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeId) ?? SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      className="relative z-10 min-h-[125vh] sm:min-h-[145vh] py-28 sm:py-36 flex flex-col justify-center overflow-hidden"
    >
      <div className="px-6 sm:px-10 lg:px-16 mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.26em] text-[#b3202c]">
            02 · Skills
          </p>
          <h2 className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[0.98]">
            Technical
            <br />
            <span className="font-serif-accent">stack &amp; tools</span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#ede6df]/65">
          Honest proficiency tiers — no inflated percentages.
        </p>
      </div>

      {/* Sliding giant outlined skill names behind the glass console */}
      <div className="relative py-10 sm:py-14">
        <div
          className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-2 overflow-hidden"
          aria-hidden="true"
        >
          <div className="marquee-left">
            <span className="outlined-skill text-6xl sm:text-8xl lg:text-[116px] pr-10">
              Python · SQL · Power BI · Pandas · LangChain · RAG ·
            </span>
            <span className="outlined-skill text-6xl sm:text-8xl lg:text-[116px] pr-10">
              Python · SQL · Power BI · Pandas · LangChain · RAG ·
            </span>
          </div>
          <div className="marquee-right">
            <span className="outlined-skill text-6xl sm:text-8xl lg:text-[116px] pr-10">
              Tableau · Streamlit · MySQL · Deep Learning · Docker ·
            </span>
            <span className="outlined-skill text-6xl sm:text-8xl lg:text-[116px] pr-10">
              Tableau · Streamlit · MySQL · Deep Learning · Docker ·
            </span>
          </div>
        </div>

        {/* Interactive Tabbed Glass Console */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10">
          <div className="glass-surface rounded-3xl p-6 sm:p-8 lg:p-10 space-y-8">
            <div
              role="tablist"
              aria-label="Skill categories"
              className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#ede6df]/15"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isActive = category.id === activeId;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(category.id)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#ede6df]"
                        : "text-[#ede6df]/65 hover:text-[#ede6df]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeSkillTab"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#9d212c] -z-10"
                      />
                    )}
                    {CATEGORY_ICONS[category.id]}
                    <span>{category.label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
              >
                {activeCategory.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-2xl border border-[#ede6df]/14 bg-black/35 p-4 flex flex-col justify-between gap-3 hover:border-[#b3202c]/55 transition-colors"
                  >
                    <span className="text-sm sm:text-[15px] font-medium text-[#ede6df]">
                      {skill.name}
                    </span>
                    <span
                      className={`self-start rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${LEVEL_STYLES[skill.level]}`}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
