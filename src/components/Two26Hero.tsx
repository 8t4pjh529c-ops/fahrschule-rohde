"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { useContactOverlay } from "@/components/OverlayProvider";

const HERO_PILLS = [
  {
    text: "Leipzig-Engelsdorf",
    rotate: -6,
    className:
      "-top-4 left-1 sm:top-1 sm:left-[8%] lg:left-[12%]",
    delay: 0.18,
  },
  {
    text: "B197 · B · A · BE",
    rotate: 5,
    className:
      "-top-3 right-1 sm:top-[42%] sm:right-[6%] lg:right-[11%]",
    delay: 0.32,
  },
  {
    text: "1:1 mit Stefan Rohde",
    rotate: -3,
    className:
      "-bottom-5 left-1/2 -translate-x-1/2 sm:-bottom-4 sm:left-[24%] sm:translate-x-0",
    delay: 0.46,
  },
] as const;

const WAVE_MARQUEE_TEXT =
  "LEIPZIG-ENGELSDORF · ENGELSDORFER STR. 263 · PKW 75 € / 45 MIN. · B197 · MOTORRAD · ANHÄNGER · LEIPZIG-ENGELSDORF · ENGELSDORFER STR. 263 · PKW 75 € / 45 MIN. · B197 · MOTORRAD · ANHÄNGER · LEIPZIG-ENGELSDORF · ENGELSDORFER STR. 263 · PKW 75 € / 45 MIN. · B197 · MOTORRAD · ANHÄNGER · ";

export function Two26Hero() {
  const { openOverlay } = useContactOverlay();
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const leftRibbonY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const leftRibbonRotate = useTransform(scrollYProgress, [0, 1], [0, -6]);
  const rightRibbonY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const rightRibbonRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);

  return (
    <section
      ref={heroRef}
      aria-label="Willkommen bei Fahrschule Stefan Rohde"
      className="relative flex min-h-[92vh] flex-col justify-between overflow-x-clip bg-[#ECF0F1] pt-28 pb-0"
    >
      {/* Left bleeding SVG ribbon stroke */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 360 620"
        fill="none"
        style={{ y: leftRibbonY, rotate: leftRibbonRotate }}
        className="pointer-events-none absolute top-12 -left-32 z-0 h-[440px] w-[240px] sm:-left-24 sm:h-[540px] sm:w-[300px] lg:-left-16 lg:h-[620px] lg:w-[360px]"
      >
        <path
          d="M-60 40 C 160 60, 260 180, 110 290 C -30 390, 220 470, 290 580"
          stroke="#FE7D21"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d="M-40 120 C 110 140, 180 230, 60 320"
          stroke="#FE7D21"
          strokeOpacity="0.28"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Right bleeding SVG ribbon stroke */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 360 620"
        fill="none"
        style={{ y: rightRibbonY, rotate: rightRibbonRotate }}
        className="pointer-events-none absolute top-20 -right-32 z-0 h-[440px] w-[240px] sm:-right-24 sm:h-[540px] sm:w-[300px] lg:-right-16 lg:h-[620px] lg:w-[360px]"
      >
        <path
          d="M420 50 C 200 90, 90 210, 250 320 C 390 420, 150 490, 70 590"
          stroke="#FE7D21"
          strokeWidth="36"
          strokeLinecap="round"
        />
        <path
          d="M390 150 C 240 175, 175 265, 295 350"
          stroke="#FE7D21"
          strokeOpacity="0.28"
          strokeWidth="14"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Center Stage */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 pt-3 pb-8 sm:px-6 sm:pt-6 sm:pb-10 lg:px-8">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-7 text-center text-[11px] font-bold uppercase tracking-[0.2em] text-[#757575] sm:mb-6 sm:text-xs sm:tracking-[0.22em]"
        >
          Fahrschule Stefan Rohde · Leipzig-Engelsdorf
        </motion.p>

        {/* Massive 2-line display headline + stamped tilted pills */}
        <div className="relative mx-auto w-full max-w-5xl py-3 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-[clamp(3.2rem,11vw,9.5rem)] uppercase leading-[1.14] tracking-[-0.02em] text-[#FE7D21] select-none"
          >
            <span className="block">SICHER FAHREN.</span>
            <span className="mt-[0.08em] block">VERDÄCHTIG ENTSPANNT.</span>
          </motion.h1>

          {HERO_PILLS.map((pill) => (
            <motion.span
              key={pill.text}
              initial={{ opacity: 0, y: -28, scale: 0.82, rotate: pill.rotate - 8 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: pill.rotate }}
              transition={{
                type: "spring",
                stiffness: 340,
                damping: 20,
                delay: pill.delay,
              }}
              className={`pointer-events-none absolute z-20 inline-flex items-center whitespace-nowrap rounded-full bg-[#111111] px-3 py-1 text-[11px] font-semibold text-[#FFFFFF] shadow-md sm:px-4 sm:py-1.5 sm:text-sm ${pill.className}`}
            >
              {pill.text}
            </motion.span>
          ))}
        </div>

        {/* Playful Zero-Photo Vector Centerpiece */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex w-full max-w-3xl flex-wrap items-center justify-center gap-2.5 sm:mt-16 sm:gap-5"
        >
          {/* Board 1: B197 orange/black board */}
          <motion.div
            whileHover={{ y: -6, rotate: -6 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex w-[142px] -rotate-3 flex-col justify-between rounded-[20px] border-2 border-[#111111] bg-[#FE7D21] p-4 text-[#111111] shadow-md sm:w-[172px] sm:p-5"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#FFFFFF]">
                PKW
              </span>
              {/* Minimalist gear-shift vector */}
              <svg
                aria-hidden="true"
                viewBox="0 0 28 28"
                className="h-5 w-5"
                fill="none"
              >
                <path
                  d="M6 7v14M14 7v14M22 7v7H6"
                  stroke="#111111"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="6" cy="7" r="2" fill="#111111" />
                <circle cx="14" cy="7" r="2" fill="#111111" />
                <circle cx="22" cy="7" r="2" fill="#111111" />
              </svg>
            </div>
            <div className="mt-4">
              <p className="font-display text-4xl leading-none tracking-tight sm:text-5xl">
                B197
              </p>
              <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-[#111111]/85">
                75 € / 45 Min.
              </p>
            </div>
          </motion.div>

          {/* Board 2: ROHDE white/black board with stylized road curve SVG */}
          <motion.div
            whileHover={{ y: -8, rotate: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="z-10 flex w-[166px] rotate-2 flex-col justify-between rounded-[22px] border-2 border-[#111111] bg-[#FFFFFF] p-4 text-[#111111] shadow-lg sm:w-[205px] sm:p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl leading-none tracking-tight text-[#111111] sm:text-3xl">
                ROHDE
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-[#FE7D21]" />
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 180 68"
              fill="none"
              className="my-2.5 h-12 w-full sm:h-14"
            >
              <path
                d="M10 56 C 48 56, 56 14, 96 14 C 132 14, 134 52, 170 52"
                stroke="#111111"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M10 56 C 48 56, 56 14, 96 14 C 132 14, 134 52, 170 52"
                stroke="#FE7D21"
                strokeWidth="2.5"
                strokeDasharray="7 7"
                strokeLinecap="round"
              />
            </svg>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#757575]">
              Leipzig · Engelsdorf
            </p>
          </motion.div>

          {/* Board 3: 19:00 black/orange theory badge */}
          <motion.div
            whileHover={{ y: -6, rotate: 6 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            className="flex w-[142px] rotate-3 flex-col justify-between rounded-[20px] border-2 border-[#111111] bg-[#111111] p-4 text-[#FFFFFF] shadow-md sm:w-[172px] sm:p-5"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FE7D21]">
                Theorie
              </span>
              <span className="rounded-full bg-[#FFFFFF]/15 px-2 py-0.5 text-[10px] font-semibold text-[#FFFFFF]">
                Mo &amp; Mi
              </span>
            </div>
            <div className="mt-4">
              <p className="font-display text-4xl leading-none tracking-tight text-[#FE7D21] sm:text-5xl">
                18:30
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wide text-[#FFFFFF]/80">
                Engelsdorf · Abends
              </p>
            </div>
          </motion.div>

          {/* Minimal animated SVG traffic cone */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: [-4, 4, -4], y: [0, -4, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            className="hidden sm:flex items-end justify-center pl-1"
          >
            <svg viewBox="0 0 64 76" fill="none" className="h-16 w-14">
              <rect
                x="6"
                y="62"
                width="52"
                height="9"
                rx="4.5"
                fill="#111111"
              />
              <path
                d="M27 10 C28.5 6, 35.5 6, 37 10 L50 62 H14 L27 10 Z"
                fill="#FE7D21"
                stroke="#111111"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M22.5 29 H41.5 L44 39 H20 L22.5 29 Z"
                fill="#FFFFFF"
                stroke="#111111"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M17.5 48 H46.5 L48.2 55 H15.8 L17.5 48 Z"
                fill="#FFFFFF"
                stroke="#111111"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>

        {/* Dual CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-12"
        >
          <button
            type="button"
            onClick={() => openOverlay()}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#111111] py-2 pr-2 pl-6 text-sm font-bold text-[#FFFFFF] shadow-md transition-colors hover:bg-[#FE7D21] sm:text-base"
          >
            <span>Jetzt starten</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111] transition-transform duration-200 group-hover:rotate-12 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>

          <a
            href="#kostenrechner"
            className="group inline-flex items-center gap-2 rounded-full border border-[#111111]/20 bg-[#FFFFFF]/70 px-6 py-3 text-sm font-bold text-[#111111] transition-colors hover:border-[#FE7D21] hover:text-[#FE7D21] sm:text-base"
          >
            <span>Kosten berechnen</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>

      {/* Bottom Boundary: Curved #FE7D21 SVG <textPath> wave marquee ribbon */}
      <div
        aria-hidden="true"
        className="relative z-10 mt-6 w-full overflow-hidden select-none"
      >
        <svg
          viewBox="0 0 1440 116"
          fill="none"
          className="block h-[76px] w-full sm:h-[96px] lg:h-[112px]"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <path
              id="two26-hero-wave-path"
              d="M -120 64 Q 180 18, 480 64 T 1080 64 T 1680 64 T 2280 64 T 2880 64"
            />
          </defs>
          {/* Solid wave ribbon band */}
          <path
            d="M -120 64 Q 180 18, 480 64 T 1080 64 T 1680 64"
            stroke="#FE7D21"
            strokeWidth="44"
            strokeLinecap="round"
            fill="none"
          />
          {/* Gliding textPath along the curve */}
          <text
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="800"
            letterSpacing="0.14em"
            dy="5"
          >
            <textPath href="#two26-hero-wave-path" startOffset="0%">
              {WAVE_MARQUEE_TEXT}
              <animate
                attributeName="startOffset"
                from="0%"
                to="-48%"
                dur="28s"
                repeatCount="indefinite"
              />
            </textPath>
          </text>
        </svg>
      </div>
    </section>
  );
}
