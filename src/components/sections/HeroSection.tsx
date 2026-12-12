"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { GitHubLogo, GmailLogo, LinkedInLogo } from "@/components/ui/OfficialLogos";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";

const LiquidGlassSphere = dynamic(
  () => import("@/components/three/LiquidGlassSphere").then((mod) => mod.LiquidGlassSphere),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] w-full items-center justify-center sm:h-[420px] lg:h-[480px]">
        <div className="h-56 w-56 animate-pulse rounded-full border border-ink-primary/10 bg-white/50 backdrop-blur-xl" />
      </div>
    ),
  }
);

const HERO_SOCIAL_KEYS = new Set(["github", "linkedin", "email"]);

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const sphereY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const sphereScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const heroSocials = SOCIAL_LINKS.filter((s) => HERO_SOCIAL_KEYS.has(s.key));

  const renderOfficialLogo = (key: string) => {
    if (key === "github") return <GitHubLogo className="h-4 w-4" />;
    if (key === "linkedin") return <LinkedInLogo className="h-4 w-4" />;
    return <GmailLogo className="h-4 w-4" />;
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 pb-16 pt-28 sm:px-6 lg:pt-32"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-2.5 font-mono text-xs tracking-wider text-sage uppercase"
          >
            <span className="animate-liquid-morph h-2.5 w-2.5 bg-sage" />
            <span>{PROFILE.availability}</span>
          </motion.p>

          {/* Kinetic Masked Typography Reveal */}
          <h1 className="font-serif text-4xl font-normal leading-[1.06] tracking-[-0.025em] text-ink-primary sm:text-5xl lg:text-[3.85rem]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                Hi, I&apos;m
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.78, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block italic text-sage"
              >
                Soumajit Chakraborty.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 font-mono text-xs tracking-wider text-sand uppercase sm:text-sm"
          >
            {PROFILE.role}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            {PROFILE.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#projects" variant="primary">
              <span>Explore My Work</span>
              <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton href="#contact" variant="glass">
              <span>Contact Me</span>
              <ArrowUpRight className="h-4 w-4 text-sage transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3 border-t border-ink-primary/10 pt-6"
          >
            {heroSocials.map((social) => (
              <motion.a
                key={social.key}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.95 }}
                href={social.href}
                target={social.key === "email" ? undefined : "_blank"}
                rel={social.key === "email" ? undefined : "noopener noreferrer"}
                className="liquid-sheen crystal-pill inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium text-ink-secondary transition-all hover:border-white hover:text-ink-primary"
              >
                <span className="text-ink-primary">{renderOfficialLogo(social.key)}</span>
                <span>{social.name}</span>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right 3D Liquid Sphere with Counter-Rotating Crystal Orbital Rings */}
        <motion.div
          style={{ y: sphereY, scale: sphereScale }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sage/20 sm:h-[360px] sm:w-[360px]"
          />
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-slateBlue/15 sm:h-[410px] sm:w-[410px]"
          />
          <LiquidGlassSphere />
        </motion.div>
      </div>
    </section>
  );
}
