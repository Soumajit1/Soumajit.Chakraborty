"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Home,
  Mail,
  User,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";

const NAV_ITEMS = [
  { id: "hero", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "projects", label: "Projects", icon: FolderGit2 },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Mail },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [scrolled, setScrolled] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const prismLeft = useTransform(smoothProgress, [0, 1], ["-20%", "105%"]);
  const crystalGlare = useMotionTemplate`radial-gradient(200px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.8), rgba(168, 212, 198, 0.25) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);

      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return { id: item.id, top: el.getBoundingClientRect().top };
      });

      const current = offsets
        .filter((o) => o.top <= 220)
        .sort((a, b) => b.top - a.top)[0];

      if (current) {
        setActiveId(current.id);
      } else if (y < 240) {
        setActiveId("hero");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="fixed left-0 right-0 top-0 z-50 h-[2px] bg-gradient-to-r from-sage via-slateBlue to-sand"
        aria-hidden="true"
      />

      {/* Centered Floating Rounded-Full Crystal Capsule matching gdgcaec.com reference */}
      <nav
        aria-label="Main Navigation"
        className="fixed left-1/2 top-3 z-40 w-max max-w-[96%] -translate-x-1/2 px-1 transition-[top] duration-300 sm:top-5 sm:max-w-fit sm:px-2"
      >
        <div
          ref={navRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`group relative flex items-center justify-between gap-1 overflow-hidden rounded-full p-1 transition-all duration-500 sm:gap-1.5 sm:p-1.5 ${
            scrolled ? "crystal-nav-scrolled" : "crystal-nav"
          }`}
        >
          {/* Upper curved crystal lens reflection */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/50 via-white/10 to-transparent"
          />

          {/* Scroll-driven crystal prism sweep */}
          <motion.span
            aria-hidden="true"
            style={{ left: prismLeft }}
            className="pointer-events-none absolute inset-y-0 w-36 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-70 blur-[1px]"
          />

          {/* Top specular rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent opacity-95"
          />

          {/* Interactive cursor glare */}
          <motion.span
            aria-hidden="true"
            style={{ background: crystalGlare }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Rounded-full navigation links */}
          <div className="relative z-10 flex items-center gap-0.5 sm:gap-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              return (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  whileTap={{ scale: 0.93 }}
                  className={`relative z-10 flex shrink-0 select-none items-center justify-center rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors duration-200 sm:px-3.5 sm:py-1.5 sm:text-xs ${
                    isActive
                      ? "font-semibold text-ink-primary"
                      : "text-ink-primary/75 hover:text-ink-primary"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="block h-4 w-4 sm:hidden" aria-hidden="true" />
                    <span className="hidden sm:inline">{item.label}</span>
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="crystal-pill absolute inset-0 rounded-full"
                    />
                  )}
                </motion.a>
              );
            })}
          </div>

          {/* Right divider + rounded-full Resume CTA */}
          <div className="relative z-10 flex shrink-0 items-center border-l border-ink-primary/15 pl-1.5 sm:pl-2">
            <motion.a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.94 }}
              className="liquid-sheen crystal-pill inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-ink-primary transition-all hover:border-white hover:text-sage"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-sage" />
            </motion.a>
          </div>
        </div>
      </nav>
    </>
  );
}
