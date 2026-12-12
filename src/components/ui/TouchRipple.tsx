"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function TouchRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let counter = 0;

    const handlePointerDown = (e: PointerEvent) => {
      counter += 1;
      const id = counter;
      const x = e.clientX;
      const y = e.clientY;

      setRipples((prev) => [...prev.slice(-5), { id, x, y }]);

      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 650);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            initial={{
              opacity: 0.65,
              scale: 0.25,
            }}
            animate={{
              opacity: 0,
              scale: 2.3,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            style={{
              left: r.x,
              top: r.y,
              translateX: "-50%",
              translateY: "-50%",
            }}
            className="absolute h-16 w-16 rounded-full border border-sage/60 bg-[radial-gradient(circle,rgba(58,102,86,0.18)_0%,rgba(255,255,255,0.25)_45%,transparent_72%)]"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
