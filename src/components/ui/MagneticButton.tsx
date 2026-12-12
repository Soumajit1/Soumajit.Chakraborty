"use client";

import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import clsx from "clsx";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  variant?: "primary" | "glass" | "ghost";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  onClick,
  target,
  rel,
  variant = "glass",
  className,
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 24, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 320, damping: 24, mass: 0.4 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.14);
    y.set((e.clientY - centerY) * 0.14);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles = clsx(
    "liquid-sheen group relative inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage/50",
    variant === "primary" &&
      "bg-sage text-white font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_10px_24px_-10px_rgba(58,102,86,0.55)] hover:bg-[#2F5547]",
    variant === "glass" &&
      "crystal-pill text-ink-primary hover:border-white hover:shadow-[inset_0_1.5px_0_#fff,0_10px_24px_-12px_rgba(22,25,29,0.22)]",
    variant === "ghost" &&
      "border border-ink-primary/12 bg-transparent text-ink-secondary hover:border-ink-primary/25 hover:bg-white/30 hover:text-ink-primary",
    disabled && "pointer-events-none opacity-60",
    className
  );

  return (
    <motion.div
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileTap={{ scale: 0.98 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {children}
        </button>
      )}
    </motion.div>
  );
}
