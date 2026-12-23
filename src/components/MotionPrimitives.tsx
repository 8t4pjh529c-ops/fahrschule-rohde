"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

const EUR_FORMATTER = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-[3px] origin-left bg-[#FE7D21]"
    />
  );
}

interface ArrowWipeBadgeProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function ArrowWipeBadge({
  size = "md",
  className = "",
}: ArrowWipeBadgeProps) {
  const boxClass =
    size === "lg"
      ? "h-10 w-10"
      : size === "sm"
        ? "h-8 w-8"
        : "h-9 w-9";
  const iconClass =
    size === "lg" ? "h-5 w-5 stroke-[2.5]" : "h-4 w-4 stroke-[2.5]";

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#FE7D21] text-[#111111] ${boxClass} ${className}`}
    >
      <ArrowUpRight
        className={`${iconClass} transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-6 group-hover:-translate-y-6`}
      />
      <ArrowUpRight
        className={`${iconClass} absolute -translate-x-6 translate-y-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0`}
      />
    </span>
  );
}

interface AnimatedEuroProps {
  value: number;
  prefix?: string;
}

export function AnimatedEuro({ value, prefix = "" }: AnimatedEuroProps) {
  const prefersReducedMotion = useReducedMotion();
  const springValue = useSpring(value, {
    stiffness: 140,
    damping: 22,
    mass: 0.4,
  });
  const [displayValue, setDisplayValue] = useState<number>(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return;
    }
    springValue.set(value);
  }, [value, prefersReducedMotion, springValue]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    return springValue.on("change", (latest) => {
      setDisplayValue(Math.round(latest));
    });
  }, [prefersReducedMotion, springValue]);

  return (
    <>
      {prefix}
      {EUR_FORMATTER.format(displayValue)}
    </>
  );
}

const CONFETTI_PARTICLES = [
  { x: -95, y: -85, r: -140, c: "#FE7D21", w: 10, h: 5 },
  { x: -65, y: -115, r: 95, c: "#111111", w: 7, h: 7 },
  { x: -30, y: -125, r: -65, c: "#FE7D21", w: 11, h: 5 },
  { x: 10, y: -130, r: 120, c: "#111111", w: 8, h: 8 },
  { x: 45, y: -115, r: -110, c: "#FE7D21", w: 10, h: 5 },
  { x: 85, y: -90, r: 150, c: "#111111", w: 7, h: 7 },
  { x: 110, y: -55, r: -80, c: "#FE7D21", w: 10, h: 4 },
  { x: -110, y: -45, r: 130, c: "#111111", w: 9, h: 4 },
  { x: -75, y: -60, r: -45, c: "#FE7D21", w: 6, h: 6 },
  { x: 70, y: -50, r: 75, c: "#FE7D21", w: 6, h: 6 },
  { x: -45, y: -95, r: 160, c: "#757575", w: 8, h: 4 },
  { x: 40, y: -90, r: -135, c: "#757575", w: 8, h: 4 },
  { x: 0, y: -105, r: 45, c: "#FE7D21", w: 9, h: 5 },
  { x: -15, y: -70, r: -95, c: "#111111", w: 6, h: 6 },
  { x: 25, y: -65, r: 110, c: "#111111", w: 6, h: 6 },
  { x: -85, y: -15, r: -120, c: "#FE7D21", w: 8, h: 4 },
  { x: 90, y: -15, r: 100, c: "#FE7D21", w: 8, h: 4 },
  { x: 0, y: -140, r: -180, c: "#111111", w: 10, h: 4 },
] as const;

export function BrandConfettiBurst() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-12 z-20 flex justify-center overflow-visible"
    >
      {CONFETTI_PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, scale: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: p.x,
            y: [0, p.y, p.y + 75],
            scale: [0, 1.15, 0.85],
            rotate: p.r,
            opacity: [1, 1, 0],
          }}
          transition={{
            duration: 1.05,
            delay: (i % 4) * 0.03,
            ease: [0.16, 1, 0.3, 1],
          }}
          style={{
            backgroundColor: p.c,
            width: `${p.w}px`,
            height: `${p.h}px`,
          }}
          className="absolute rounded-full"
        />
      ))}
    </div>
  );
}
