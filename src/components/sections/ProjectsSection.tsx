"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GitHubLogo } from "@/components/ui/OfficialLogos";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

const SPOTLIGHT_MAP = {
  sage: "rgba(255, 255, 255, 0.72)",
  slate: "rgba(255, 255, 255, 0.72)",
  sand: "rgba(255, 255, 255, 0.72)",
};

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(-350);
  const mouseY = useMotionValue(-350);

  /* Smooth 3D perspective tilt driven by pointer position */
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);
  const rotateY = useSpring(useTransform(normX, [-0.5, 0.5], [-4.5, 4.5]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(normY, [-0.5, 0.5], [4.5, -4.5]), {
    stiffness: 240,
    damping: 22,
  });

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    mouseX.set(px);
    mouseY.set(py);
    normX.set(px / rect.width - 0.5);
    normY.set(py / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    mouseX.set(-350);
    mouseY.set(-350);
    normX.set(0);
    normY.set(0);
  };

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, ${SPOTLIGHT_MAP[project.accent]}, rgba(168, 212, 198, 0.16) 45%, transparent 75%)`;

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      whileTap={{ scale: 0.985 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{ duration: 0.58, delay: 0.06 * index, ease: [0.22, 1, 0.36, 1] }}
      className="liquid-glass group relative flex flex-col justify-between overflow-hidden rounded-xl p-5 transition-colors duration-300 hover:border-white sm:p-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/35 via-white/10 to-transparent"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 top-0 h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <span className="font-mono text-[11px] tracking-wider text-sage uppercase">
              {project.number} · {project.category}
            </span>
            <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink-primary">
              {project.title}
            </h3>
            <p className="mt-0.5 text-xs font-medium text-sand">{project.subtitle}</p>
          </div>

          <div className="flex h-20 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/85 bg-white/45 p-2 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_4px_12px_-4px_rgba(22,25,29,0.12)] sm:h-24 sm:w-32">
            <img
              src={project.image}
              alt={`${project.title} thumbnail`}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
          {project.description}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-ink-primary/10 pt-3.5">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
            >
              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sage" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-5 border-t border-ink-primary/10 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-white/75 bg-white/30 px-2 py-0.5 font-mono text-[11px] text-ink-secondary backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2.5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="liquid-sheen crystal-pill inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-medium text-ink-primary transition-all hover:border-white"
          >
            <GitHubLogo className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-sheen inline-flex items-center gap-1.5 rounded-lg bg-sage px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F5547]"
            >
              <span>Live Demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="liquid-sheen inline-flex items-center gap-1.5 rounded-lg border border-sage/35 bg-sage/10 px-3.5 py-2 text-xs font-medium text-sage transition-colors hover:bg-sage/15"
            >
              <span>View Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ["start end", "end start"],
  });

  const leftColumnY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightColumnY = useTransform(scrollYProgress, [0, 1], [-14, 22]);

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeader
        index="03"
        kicker="Selected Projects"
        title="Full-Stack & Applied Engineering Work"
        subtitle="Organized overview of web marketplaces, scholarship workflows, recruitment systems, and computer vision classification."
      />

      <div ref={gridRef} className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            style={{ y: index % 2 === 0 ? leftColumnY : rightColumnY }}
          >
            <ProjectCard project={project} index={index} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
