"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  kicker: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, kicker, title, subtitle }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 grid gap-4 border-b border-ink-primary/10 pb-7 md:mb-16 lg:grid-cols-12 lg:items-end lg:gap-8"
    >
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-4"
      >
        <div className="flex items-center gap-3">
          <span className="animate-liquid-morph inline-block h-2 w-2 bg-sage" aria-hidden="true" />
          <span className="font-mono text-xs tracking-[0.2em] text-sage uppercase">
            {index} / {kicker}
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-8"
      >
        <h2 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink-primary sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {subtitle}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
