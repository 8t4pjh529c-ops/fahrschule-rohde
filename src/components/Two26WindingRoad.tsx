"use client";

import { useId, useRef, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

// Symmetrical, tangent-continuous S-curve (viewBox 0 0 1000 1400)
// Starts & ends cleanly centered at x=500 so top/bottom editorial fades feel natural.
const ROAD_PATH =
  "M 500 0 C 500 110, 820 140, 820 290 C 820 450, 180 460, 180 640 C 180 820, 820 820, 820 990 C 820 1160, 500 1210, 500 1400";

interface Milestone {
  id: string;
  step: string;
  leftTitle: string;
  rightTitle: string;
  caption: string;
  align: "left" | "right";
  pillRotate: number;
  icon: ReactNode;
}

const MILESTONES: Milestone[] = [
  {
    id: "anmeldung",
    step: "01",
    leftTitle: "ANMELDUNG",
    rightTitle: "& ANTRAG",
    caption: "Persönlich Mo & Mi 17–19 Uhr in der Engelsdorfer Str. 263 — wir starten deinen Antrag direkt.",
    align: "left",
    pillRotate: -2,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-7 w-7 sm:h-8 sm:w-8">
        <rect x="7" y="5" width="18" height="22" rx="3" stroke="currentColor" strokeWidth="2.4" />
        <path d="M12 5.5V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M11 13h10M11 18h7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "theorie",
    step: "02",
    leftTitle: "THEORIE",
    rightTitle: "ABENDS",
    caption: "Mo & Mi in Leipzig-Engelsdorf ab 18:30 Uhr — verständlich und praxisnah.",
    align: "right",
    pillRotate: 2,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-7 w-7 sm:h-8 sm:w-8">
        <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="2.4" />
        <path d="M16 10v6l4 2.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "erste-fahrt",
    step: "03",
    leftTitle: "ERSTE",
    rightTitle: "FAHRT",
    caption: "Ruhiger 1:1-Einstieg mit Stefan Rohde — Schritt für Schritt durch Leipzig-Engelsdorf.",
    align: "left",
    pillRotate: -1.5,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-7 w-7 sm:h-8 sm:w-8">
        <circle cx="16" cy="16" r="10.5" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="16" cy="16" r="2.5" fill="currentColor" />
        <path d="M6.5 14.5h19M16 18.5v7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "sonderfahrten",
    step: "04",
    leftTitle: "SONDER",
    rightTitle: "FAHRTEN",
    caption: "Überland, Autobahn und Nachtfahrt souverän und sicher meistern.",
    align: "right",
    pillRotate: 2.2,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-7 w-7 sm:h-8 sm:w-8">
        <path d="M9 26L13 6M23 26L19 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M16 8v3M16 15v3M16 22v3" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "pruefungsreife",
    step: "05",
    leftTitle: "PRÜFUNGS",
    rightTitle: "REIFE",
    caption: "Realistische Prüfungs-Simulation auf echten Strecken rund um Leipzig.",
    align: "left",
    pillRotate: -2,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-7 w-7 sm:h-8 sm:w-8">
        <path
          d="M16 4l9 3.6v7.8c0 5.5-3.8 10.2-9 12.6-5.2-2.4-9-7.1-9-12.6V7.6L16 4Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path d="M12 16l2.8 2.8L20.5 13" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "schein",
    step: "06",
    leftTitle: "SCHEIN",
    rightTitle: "IN DER HAND",
    caption: "Geschafft! Sicher unterwegs — ob B197, Klasse B, Motorrad oder Anhänger.",
    align: "right",
    pillRotate: 1.5,
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" className="h-7 w-7 sm:h-8 sm:w-8">
        <rect x="4" y="8" width="24" height="16" rx="3" stroke="currentColor" strokeWidth="2.4" />
        <circle cx="11" cy="15.5" r="2.5" stroke="currentColor" strokeWidth="2.2" />
        <path d="M17 13h7M17 18h5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function Two26WindingRoad() {
  const roadRef = useRef<HTMLDivElement>(null);
  const desktopMaskId = useId();
  const mobileMaskId = useId();

  const { scrollYProgress } = useScroll({
    target: roadRef,
    offset: ["start 0.85", "end 0.65"],
  });

  // Silky spring-damped scroll progress for fluid kinetic road drawing
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.25,
    restDelta: 0.0005,
  });

  const roadDashOffset = useTransform(smoothProgress, [0, 1], [1000, 0]);
  const roadOpacity = useTransform(smoothProgress, [0, 0.01], [0, 1]);

  return (
    <section
      id="ablauf"
      aria-labelledby="winding-road-heading"
      className="relative overflow-x-clip bg-[#ECF0F1] py-14 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Header */}
        <div className="relative mb-16 sm:mb-24">
          <p className="text-left text-xs font-bold uppercase tracking-[0.22em] text-[#757575]">
            SO LÄUFT&apos;S AB
          </p>
          <h2
            id="winding-road-heading"
            className="mt-4 text-center font-display text-[clamp(3rem,9vw,7.5rem)] uppercase leading-[0.88] tracking-[-0.02em] text-[#FE7D21]"
          >
            <span className="block">DEIN WEG</span>
            <span className="block">ZUM SCHEIN</span>
          </h2>
        </div>

        {/* Winding Road Container */}
        <div ref={roadRef} className="relative mx-auto max-w-5xl py-6 md:py-14">
          {/* MOBILE (< md): Dedicated crisp vertical German road along left rail */}
          <div
            aria-hidden="true"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 5%, black 95%, transparent 100%)",
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-12 md:hidden"
          >
            <svg
              viewBox="0 0 48 1000"
              fill="none"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <mask
                  id={mobileMaskId}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="48"
                  height="1000"
                >
                  <motion.path
                    d="M 24 0 L 24 1000"
                    pathLength={1000}
                    stroke="#FFFFFF"
                    strokeWidth="48"
                    strokeLinecap="butt"
                    strokeDasharray="1000 10000"
                    style={{ strokeDashoffset: roadDashOffset, opacity: roadOpacity }}
                  />
                </mask>
              </defs>

              {/* Subtle unfilled mobile road preview */}
              <path
                d="M 24 0 L 24 1000"
                stroke="rgba(117, 117, 117, 0.16)"
                strokeWidth="22"
                strokeLinecap="butt"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 24 0 L 24 1000"
                stroke="rgba(255, 255, 255, 0.6)"
                strokeWidth="2"
                strokeLinecap="butt"
                strokeDasharray="12 10"
                vectorEffect="non-scaling-stroke"
              />

              {/* Scroll-revealed crisp vertical asphalt road */}
              <g mask={`url(#${mobileMaskId})`}>
                <path
                  d="M 24 0 L 24 1000"
                  stroke="#111111"
                  strokeWidth="24"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 24 0 L 24 1000"
                  stroke="#FFFFFF"
                  strokeWidth="19"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 24 0 L 24 1000"
                  stroke="#111111"
                  strokeWidth="16"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d="M 24 0 L 24 1000"
                  stroke="#FFFFFF"
                  strokeWidth="2.2"
                  strokeLinecap="butt"
                  strokeDasharray="12 10"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            </svg>
          </div>

          {/* DESKTOP (>= md): Continuous S-curve German road with soft top & bottom fade */}
          <div
            aria-hidden="true"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
            className="pointer-events-none absolute inset-0 hidden md:block"
          >
            <svg
              viewBox="0 0 1000 1400"
              fill="none"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <defs>
                <mask
                  id={desktopMaskId}
                  maskUnits="userSpaceOnUse"
                  x="0"
                  y="0"
                  width="1000"
                  height="1400"
                >
                  <motion.path
                    d={ROAD_PATH}
                    pathLength={1000}
                    stroke="#FFFFFF"
                    strokeWidth="110"
                    strokeLinecap="butt"
                    strokeDasharray="1000 10000"
                    style={{ strokeDashoffset: roadDashOffset, opacity: roadOpacity }}
                  />
                </mask>
              </defs>

              {/* Subtle unfilled road preview track */}
              <path
                d={ROAD_PATH}
                stroke="rgba(117, 117, 117, 0.14)"
                strokeWidth="30"
                strokeLinecap="butt"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={ROAD_PATH}
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth="2.4"
                strokeLinecap="butt"
                strokeDasharray="16 14"
                vectorEffect="non-scaling-stroke"
              />

              {/* Scroll-revealed classic German Landstraße */}
              <g mask={`url(#${desktopMaskId})`}>
                <path
                  d={ROAD_PATH}
                  stroke="#111111"
                  strokeWidth="32"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={ROAD_PATH}
                  stroke="#FFFFFF"
                  strokeWidth="26"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={ROAD_PATH}
                  stroke="#111111"
                  strokeWidth="22.5"
                  strokeLinecap="butt"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={ROAD_PATH}
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="butt"
                  strokeDasharray="16 14"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            </svg>
          </div>

          {/* 6 Milestones */}
          <ol className="relative z-10 flex flex-col gap-10 md:gap-24 lg:gap-28">
            {MILESTONES.map((item) => {
              const isRight = item.align === "right";
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="min-w-0"
                >
                  {/* MOBILE Layout: Icon pinned directly onto the left vertical road + crisp right card */}
                  <div className="flex items-start gap-4 md:hidden">
                    <motion.span
                      whileInView={{ scale: [0.85, 1.05, 1] }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#111111] text-[#FE7D21] shadow-md ring-4 ring-[#ECF0F1]"
                    >
                      {item.icon}
                    </motion.span>
                    <div className="min-w-0 flex-1 rounded-[20px] border-[1.5px] border-[#FE7D21]/45 bg-[#FFFFFF] p-4 shadow-xs">
                      <span className="inline-flex items-center rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#FFFFFF]">
                        Schritt {item.step}
                      </span>
                      <h3 className="mt-2 font-display text-2xl uppercase leading-[1.02] tracking-[-0.01em] text-[#FE7D21]">
                        {item.leftTitle} {item.rightTitle}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#111111]/80">
                        {item.caption}
                      </p>
                    </div>
                  </div>

                  {/* DESKTOP Layout: Alternating Two26 split title + tilted pill */}
                  <div
                    className={`hidden min-w-0 flex-col md:flex ${
                      isRight ? "items-end text-right" : "items-start text-left"
                    }`}
                  >
                    <span className="mb-2 inline-flex items-center rounded-full bg-[#111111] px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-[#FFFFFF]">
                      Schritt {item.step}
                    </span>

                    <div
                      className={`flex flex-wrap items-center gap-4 ${
                        isRight ? "justify-end" : "justify-start"
                      }`}
                    >
                      <span
                        style={{ paintOrder: "stroke fill", WebkitTextStroke: "6px #ECF0F1" }}
                        className="font-display text-[clamp(2.6rem,5.8vw,4.5rem)] uppercase leading-[0.94] tracking-[-0.02em] text-[#FE7D21]"
                      >
                        {item.leftTitle}
                      </span>

                      <motion.span
                        whileHover={{ rotate: 10, scale: 1.08 }}
                        whileInView={{ rotate: [0, -8, 4, 0] }}
                        viewport={{ once: true, amount: 0.6 }}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#111111] text-[#FE7D21] shadow-md ring-4 ring-[#ECF0F1]"
                      >
                        {item.icon}
                      </motion.span>

                      <span
                        style={{ paintOrder: "stroke fill", WebkitTextStroke: "6px #ECF0F1" }}
                        className="font-display text-[clamp(2.6rem,5.8vw,4.5rem)] uppercase leading-[0.94] tracking-[-0.02em] text-[#FE7D21]"
                      >
                        {item.rightTitle}
                      </span>
                    </div>

                    <div
                      style={{ transform: `rotate(${item.pillRotate}deg)` }}
                      className="mt-4 max-w-md rounded-full border-[1.5px] border-[#FE7D21] bg-[#ECF0F1] px-5 py-2.5 text-center text-sm font-medium leading-snug text-[#FE7D21] shadow-xs"
                    >
                      {item.caption}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
