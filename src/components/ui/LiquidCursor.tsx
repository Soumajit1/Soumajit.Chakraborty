"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function LiquidCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const auraX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.6 });
  const auraY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.6 });

  const dotX = useSpring(mouseX, { stiffness: 520, damping: 32, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 520, damping: 32, mass: 0.25 });

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCoarse || reducedMotion) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, textarea, [data-interactive='true']");
      setHoveringInteractive(Boolean(interactive));
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <motion.div
        style={{
          x: auraX,
          y: auraY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: hoveringInteractive ? 1.3 : 1,
          opacity: hoveringInteractive ? 0.45 : 0.28,
        }}
        transition={{ duration: 0.25 }}
        className="h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(58,102,86,0.14)_0%,rgba(75,107,138,0.06)_42%,transparent_72%)] blur-2xl"
      />
      <motion.div
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hoveringInteractive ? 36 : 13,
          height: hoveringInteractive ? 36 : 13,
          borderColor: hoveringInteractive
            ? "rgba(58, 102, 86, 0.55)"
            : "rgba(22, 25, 29, 0.28)",
          backgroundColor: hoveringInteractive
            ? "rgba(58, 102, 86, 0.08)"
            : "rgba(22, 25, 29, 0.04)",
        }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="rounded-full border backdrop-blur-[1px]"
      />
    </div>
  );
}
