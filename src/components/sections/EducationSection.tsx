"use client";

import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EDUCATION } from "@/data/portfolio";

export function EducationSection() {
  return (
    <section id="education" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeader
        index="05"
        kicker="Education"
        title="Academic Background"
      />

      <LiquidGlassCard spotlightColor="rgba(58, 102, 86, 0.08)" className="rounded-xl">
        <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <span className="inline-block rounded border border-ink-primary/12 bg-white/80 px-3 py-1 font-mono text-xs text-sand">
                {EDUCATION.duration}
              </span>

              <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                {EDUCATION.degree}
              </h3>
              <p className="mt-2 text-lg font-medium text-sage">{EDUCATION.institution}</p>

              <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-ink-secondary sm:text-sm">
                <span>{EDUCATION.location}</span>
              </div>
            </div>

            <p className="mt-6 border-t border-ink-primary/10 pt-5 text-sm leading-relaxed text-ink-secondary">
              Building a strong foundation in algorithms, systems architecture, and database design
              while applying theory in full-stack software projects and campus developer leadership.
            </p>
          </div>

          <div className="flex flex-col justify-center rounded-lg border border-white/70 bg-white/20 p-6 backdrop-blur-md lg:col-span-5">
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-ink-muted">
              Core Coursework
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {EDUCATION.coursework.map((course) => (
                <div
                  key={course}
                  className="flex items-center justify-between rounded-lg border border-white/75 bg-white/30 px-3.5 py-2.5 text-xs font-medium text-ink-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] sm:text-sm"
                >
                  <span>{course}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </LiquidGlassCard>
    </section>
  );
}
