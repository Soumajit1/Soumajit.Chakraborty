"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const spineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeader
        index="04"
        kicker="Experience & Achievements"
        title="Internships, Leadership & Recognition"
        subtitle="Chronological record of engineering internships, hackathon selections, competitive programming, and certifications."
      />

      <div ref={containerRef} className="relative pl-6 sm:pl-10">
        <div
          aria-hidden="true"
          className="absolute bottom-2 left-2.5 top-2 w-[2px] rounded-full bg-ink-primary/10 sm:left-4"
        />

        <motion.div
          aria-hidden="true"
          style={{ height: spineHeight }}
          className="absolute left-2.5 top-2 w-[2px] rounded-full bg-gradient-to-b from-sage via-slateBlue to-sand sm:left-4"
        />

        <div className="space-y-6">
          {EXPERIENCE_TIMELINE.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, x: -24, y: 10 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              whileTap={{ scale: 0.99 }}
              viewport={{ once: false, amount: 0.14 }}
              transition={{ duration: 0.52, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                className="absolute -left-[22px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-sage bg-canvas shadow-[0_0_0_4px_rgba(58,102,86,0.14)] sm:-left-[31px]"
              />

              <div className="liquid-glass rounded-xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded border border-sage/30 bg-sage/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sage">
                        {entry.type}
                      </span>
                      <span className="font-mono text-xs text-ink-muted">{entry.period}</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-ink-primary sm:text-xl">
                      {entry.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-sand">
                      {entry.organization}
                    </p>
                  </div>

                  {entry.badge && (
                    <span className="rounded border border-ink-primary/10 bg-white/75 px-3 py-1 font-mono text-[11px] text-ink-secondary">
                      {entry.badge}
                    </span>
                  )}
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                  {entry.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-ink-primary/10 pt-4">
                  {entry.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {entry.link && (
                  <div className="mt-4">
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-sage transition-colors hover:text-ink-primary"
                    >
                      <span>Verify credential / profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
