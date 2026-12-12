"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { TechLogo } from "@/components/ui/OfficialLogos";
import { SKILL_CATEGORIES, SkillCategory, SkillItem } from "@/data/portfolio";

type FilterId = "all" | SkillCategory["id"];

const ACCENT_COLOR = {
  sage: "text-sage",
  slate: "text-slateBlue",
  sand: "text-sand",
};

export function SkillsSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const visibleCategories =
    activeFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const totalCount = SKILL_CATEGORIES.reduce((acc, c) => acc + c.items.length, 0);

  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      {/* Main Heading with Integrated Dropdown Trigger */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="border-b border-ink-primary/10 pb-7"
      >
        <div className="grid gap-4 lg:grid-cols-12 lg:items-end lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="animate-liquid-morph inline-block h-2 w-2 bg-sage" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.2em] text-sage uppercase">
                02 / Skills &amp; Technologies
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end lg:col-span-8">
            <div>
              <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
                Skills
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                {isExpanded
                  ? "Click any technology to inspect where it is applied, or collapse the drawer."
                  : "Click the dropdown to reveal programming languages, frameworks, databases, and cloud tools."}
              </p>
            </div>

            {/* Interactive Crystal Dropdown Button */}
            <motion.button
              type="button"
              onClick={() => {
                setIsExpanded((prev) => !prev);
                if (isExpanded) setSelectedSkill(null);
              }}
              aria-expanded={isExpanded}
              aria-controls="skills-dropdown-panel"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              className={`liquid-sheen inline-flex shrink-0 items-center gap-3 rounded-full px-5 py-2.5 text-xs font-medium tracking-wide transition-all ${
                isExpanded
                  ? "bg-sage text-white shadow-[0_10px_24px_-8px_rgba(58,102,86,0.5)]"
                  : "crystal-pill text-ink-primary hover:border-white"
              }`}
            >
              <span>{isExpanded ? "Hide Skills" : `Show Skills (${totalCount})`}</span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex items-center justify-center"
              >
                <ChevronDown className="h-4 w-4" />
              </motion.span>
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Dropdown Expandable Skills Content */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id="skills-dropdown-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-10">
              {/* Category Filter Pills */}
              <div className="mb-8 flex flex-wrap items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => {
                    setActiveFilter("all");
                    setSelectedSkill(null);
                  }}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    activeFilter === "all"
                      ? "text-white"
                      : "crystal-pill text-ink-secondary hover:text-ink-primary"
                  }`}
                >
                  {activeFilter === "all" && (
                    <motion.span
                      layoutId="skillFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-sage shadow-sm"
                    />
                  )}
                  All Categories
                </motion.button>

                {SKILL_CATEGORIES.map((cat) => {
                  const isSelected = activeFilter === cat.id;
                  return (
                    <motion.button
                      key={cat.id}
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        setActiveFilter(cat.id);
                        setSelectedSkill(null);
                      }}
                      className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                        isSelected
                          ? "text-white"
                          : "crystal-pill text-ink-secondary hover:text-ink-primary"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="skillFilterPill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full bg-sage shadow-sm"
                        />
                      )}
                      {cat.label}
                    </motion.button>
                  );
                })}
              </div>

              {/* Materialized Skill Groups with Official SVG Logos */}
              <div className="space-y-6">
                {visibleCategories.map((category, catIdx) => (
                  <motion.div
                    key={category.id}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: 0.42,
                      delay: catIdx * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="liquid-glass relative overflow-hidden rounded-2xl p-6 sm:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/35 via-white/10 to-transparent"
                    />

                    <div className="relative z-10 mb-5 flex flex-col justify-between gap-2 border-b border-ink-primary/10 pb-4 sm:flex-row sm:items-center">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-ink-primary">
                          {category.label}
                        </h3>
                        <p className="mt-0.5 text-xs text-ink-secondary">{category.description}</p>
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted uppercase tracking-widest">
                        {category.items.length} Technologies
                      </span>
                    </div>

                    <div className="relative z-10 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                      {category.items.map((skill, idx) => {
                        const isInspected =
                          selectedSkill?.name === skill.name &&
                          selectedSkill?.level === skill.level;
                        const arcX = (idx % 2 === 0 ? -1 : 1) * (12 + (idx % 3) * 5);
                        return (
                          <motion.button
                            key={`${category.id}-${skill.name}`}
                            type="button"
                            onClick={() => setSelectedSkill(isInspected ? null : skill)}
                            initial={{
                              opacity: 0,
                              scale: 0.4,
                              y: 26,
                              x: arcX,
                              rotate: idx % 2 === 0 ? -8 : 8,
                            }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              y: 0,
                              x: 0,
                              rotate: 0,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 260,
                              damping: 17,
                              mass: 0.85,
                              delay: catIdx * 0.05 + idx * 0.045,
                            }}
                            whileHover={{ y: -6, scale: 1.04 }}
                            whileTap={{ scale: 0.93 }}
                            className={`liquid-sheen group flex flex-col items-start justify-between rounded-xl border p-3.5 text-left backdrop-blur-md transition-all ${
                              isInspected
                                ? "border-sage bg-white/75 shadow-[0_12px_28px_-12px_rgba(58,102,86,0.38)]"
                                : "border-white/80 bg-white/25 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.9)] hover:border-white hover:bg-white/50"
                            }`}
                          >
                            <motion.span
                              animate={
                                skill.name === "React"
                                  ? { rotate: 360 }
                                  : undefined
                              }
                              transition={
                                skill.name === "React"
                                  ? { duration: 14, repeat: Infinity, ease: "linear" }
                                  : undefined
                              }
                              className={`flex h-9 w-9 items-center justify-center rounded-lg border border-white/80 bg-white/50 shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                                ACCENT_COLOR[skill.accent]
                              }`}
                            >
                              <TechLogo name={skill.name} className="h-5 w-5" />
                            </motion.span>

                            <div className="mt-3.5">
                              <p className="font-display text-sm font-semibold text-ink-primary">
                                {skill.name}
                              </p>
                              <p className="mt-0.5 text-[11px] text-ink-secondary">{skill.level}</p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Applied Context Banner */}
              <AnimatePresence>
                {selectedSkill && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.25 }}
                    className="crystal-pill mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:px-6"
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white bg-white/75 ${
                          ACCENT_COLOR[selectedSkill.accent]
                        }`}
                      >
                        <TechLogo name={selectedSkill.name} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-sm font-semibold text-ink-primary">
                          {selectedSkill.name} ·{" "}
                          <span className="font-mono text-xs font-normal text-sage">
                            {selectedSkill.level}
                          </span>
                        </p>
                        <p className="mt-0.5 text-xs text-ink-secondary">
                          {selectedSkill.usedIn}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedSkill(null)}
                      className="font-mono text-[11px] text-ink-muted hover:text-ink-primary"
                    >
                      Dismiss
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
