"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  hue: string;
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollYProgress } = useScroll();

  /* Continuous scroll-linked parallax & organic rotation */
  const contourRotate = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const contourY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const washOneY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const washTwoY = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const dotsY = useTransform(scrollYProgress, [0, 1], [0, -65]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -1000, y: -1000 };
    const hues = ["58, 102, 86", "75, 107, 138", "138, 109, 79", "22, 25, 29"];
    const count = Math.min(30, Math.max(14, Math.floor(width / 50)));

    const particles: Particle[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2 - 0.04,
      radius: Math.random() * 1.4 + 0.55,
      alpha: Math.random() * 0.16 + 0.06,
      hue: hues[idx % hues.length],
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 14000 && distSq > 1) {
          const force = (1 - Math.sqrt(distSq) / 118) * 0.06;
          p.vx += (dx / Math.sqrt(distSq)) * force;
          p.vy += (dy / Math.sqrt(distSq)) * force;
        }

        p.vx *= 0.99;
        p.vy *= 0.99;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Scroll-parallax Swiss dot grid */}
      <motion.div
        style={{ y: dotsY }}
        className="bg-swiss-dots absolute -inset-y-24 inset-x-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_84%)]"
      />

      {/* Scroll-rotating organic topographic contour lines */}
      <motion.svg
        style={{ rotate: contourRotate, y: contourY }}
        className="absolute -right-24 top-20 h-[42rem] w-[42rem] opacity-[0.065] text-ink-primary"
        viewBox="0 0 600 600"
        fill="none"
      >
        <path
          d="M300 60C410 60 515 130 535 240C555 350 480 490 360 520C240 550 110 475 75 355C40 235 190 60 300 60Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M300 115C385 115 465 170 480 250C495 330 435 440 345 465C255 490 155 430 125 340C95 250 215 115 300 115Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M300 170C360 170 415 210 425 265C435 320 390 390 330 410C270 430 200 385 180 325C160 265 240 170 300 170Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </motion.svg>

      {/* Subtle fine grain texture */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.025]" xmlns="http://www.w3.org/2000/svg">
        <filter id="editorialGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#editorialGrain)" />
      </svg>

      {/* Scroll-driven soft pastel sage, slate & sand washes */}
      <motion.div
        style={{ y: washOneY }}
        className="animate-aurora-slow absolute -left-[10%] -top-[12%] h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(58,102,86,0.14)_0%,rgba(58,102,86,0.03)_52%,transparent_75%)] blur-3xl"
      />
      <motion.div
        style={{ y: washTwoY }}
        className="animate-aurora-reverse absolute -right-[10%] top-[22%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(75,107,138,0.12)_0%,rgba(75,107,138,0.02)_52%,transparent_75%)] blur-3xl"
      />
      <div className="animate-liquid-morph animate-aurora-slow absolute bottom-[-12%] left-[25%] h-[28rem] w-[34rem] bg-[radial-gradient(circle,rgba(201,184,163,0.18)_0%,rgba(58,102,86,0.03)_55%,transparent_78%)] blur-3xl" />

      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-75" />
    </div>
  );
}
