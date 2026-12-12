"use client";

import { motion } from "framer-motion";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROFILE } from "@/data/portfolio";

const FOCUS_PILLARS = [
  {
    number: "01",
    title: "Full-Stack Engineering",
    text: "Designing cohesive web applications from React interfaces to Express/Java REST APIs and normalized MySQL schemas.",
  },
  {
    number: "02",
    title: "Algorithmic Problem Solving",
    text: "110+ LeetCode problems solved and TCS CodeVita qualifier—grounded in Data Structures, Algorithms, and complexity analysis.",
  },
  {
    number: "03",
    title: "Cloud & Applied AI",
    text: "Working with Google Cloud, Docker, and practical AI integrations such as the Google Language API and CNN image classification.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeader
        index="01"
        kicker="About Me"
        title="Software engineering grounded in clarity and reliability."
        subtitle="Computer Science & Engineering undergraduate at Asansol Engineering College focused on full-stack development and structured problem solving."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <LiquidGlassCard
          className="lg:col-span-7"
          spotlightColor="rgba(58, 102, 86, 0.08)"
        >
          <div className="flex h-full flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="font-mono text-xs tracking-wider text-sage uppercase">
                B.Tech CSE · Asansol Engineering College (2024–2028)
              </p>

              <p className="mt-5 text-base leading-relaxed text-ink-primary sm:text-lg">
                I am a Computer Science &amp; Engineering student at{" "}
                <span className="font-semibold text-sage">Asansol Engineering College</span>{" "}
                dedicated to building dependable full-stack web applications and clean backend
                architectures.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Through projects like{" "}
                <span className="font-medium text-ink-primary">AgriLink</span> and the{" "}
                <span className="font-medium text-ink-primary">Unified Scholarship Portal</span>, I
                have engineered multi-role workflows, RESTful services, and relational database
                schemas. Alongside development, I practice data structures consistently and lead
                technical initiatives as a Core Committee Member at{" "}
                <span className="font-medium text-ink-primary">GDGoC AEC</span>.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-ink-primary/10 pt-6 sm:grid-cols-4">
              {PROFILE.stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.06 * idx }}
                  className="rounded-lg border border-white/75 bg-white/25 p-3.5 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]"
                >
                  <p className="font-display text-xl font-bold tracking-tight text-ink-primary">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-secondary">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </LiquidGlassCard>

        <div className="flex flex-col gap-4 lg:col-span-5">
          {FOCUS_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="liquid-glass-subtle rounded-xl p-5 transition-colors hover:border-sage/40"
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 font-mono text-xs font-medium text-sage">
                  {pillar.number}
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold text-ink-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {pillar.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
