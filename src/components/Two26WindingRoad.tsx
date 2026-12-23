"use client";

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

// Build a symmetrical, tangent-continuous S-curve in exact 1:1 screen pixel coordinates
// so the SVG needs no preserveAspectRatio="none" distortion — keeping the leading edge
// of the scroll mask strictly perpendicular (90°) to the road edges on every screen size.
function buildRoadPath(w: number, h: number): string {
  const cx = w * 0.5;
  const rx = w * 0.82;
  const lx = w * 0.18;
  return [
    `M ${cx} 0`,
    `C ${cx} ${h * 0.08}, ${rx} ${h * 0.1}, ${rx} ${h * 0.21}`,
    `C ${rx} ${h * 0.32}, ${lx} ${h * 0.33}, ${lx} ${h * 0.46}`,
    `C ${lx} ${h * 0.59}, ${rx} ${h * 0.59}, ${rx} ${h * 0.71}`,
    `C ${rx} ${h * 0.83}, ${cx} ${h * 0.86}, ${cx} ${h}`,
  ].join(" ");
}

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
  const measurePathRef = useRef<SVGPathElement>(null);
  const naviPinRef = useRef<SVGGElement>(null);
  const maskId = useId();
  const [dims, setDims] = useState({ w: 1000, h: 1400 });

  useEffect(() => {
    const el = roadRef.current;
    if (!el) return;

    const update = () => {
      const w = Math.max(1, Math.round(el.clientWidth));
      const h = Math.max(1, Math.round(el.clientHeight));
      setDims((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const roadPath = useMemo(() => buildRoadPath(dims.w, dims.h), [dims.w, dims.h]);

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

  // 60fps direct SVG transform update for the tangential navigation arrow riding the road tip
  useEffect(() => {
    const updateNaviPin = (progress: number) => {
      const pathEl = measurePathRef.current;
      const pinEl = naviPinRef.current;
      if (!pathEl || !pinEl) return;

      const clamped = Math.max(0, Math.min(1, progress));
      if (clamped < 0.015 || clamped > 0.992) {
        pinEl.style.opacity = "0";
        return;
      }

      const totalLength = pathEl.getTotalLength();
      if (totalLength <= 0) return;

      const dist = clamped * totalLength;
      const pt = pathEl.getPointAtLength(dist);
      const ahead = pathEl.getPointAtLength(Math.min(totalLength, dist + 4));
      const angleDeg =
        (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;

      pinEl.style.opacity = "1";
      pinEl.setAttribute(
        "transform",
        `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)}) rotate(${angleDeg.toFixed(1)})`,
      );
    };

    updateNaviPin(smoothProgress.get());
    return smoothProgress.on("change", updateNaviPin);
  }, [smoothProgress, roadPath]);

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
        <div ref={roadRef} className="relative mx-auto max-w-5xl py-10 sm:py-14">
          {/* Soft top & bottom editorial fade wrapper */}
          <div
            aria-hidden="true"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)",
            }}
            className="pointer-events-none absolute inset-0"
          >
            {/* 1:1 pixel-matched SVG so leading mask cut is strictly 90° perpendicular to road edges */}
            <svg
              width={dims.w}
              height={dims.h}
              viewBox={`0 0 ${dims.w} ${dims.h}`}
              fill="none"
              className="block h-full w-full"
            >
              <defs>
                <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={dims.w} height={dims.h}>
                  <motion.path
                    d={roadPath}
                    pathLength={1000}
                    stroke="#FFFFFF"
                    strokeWidth="44"
                    strokeLinecap="butt"
                    strokeDasharray="1000 10000"
                    style={{ strokeDashoffset: roadDashOffset, opacity: roadOpacity }}
                  />
                </mask>
                {/* 3D Alpine White BMW 3er Touring shading gradients */}
                <linearGradient id={`${maskId}-body`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D8DFE3" />
                  <stop offset="22%" stopColor="#FFFFFF" />
                  <stop offset="50%" stopColor="#F8FAFC" />
                  <stop offset="78%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#CBD5E1" />
                </linearGradient>
                <linearGradient id={`${maskId}-glass`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="48%" stopColor="#334155" />
                  <stop offset="55%" stopColor="#1E293B" />
                  <stop offset="100%" stopColor="#0B0F19" />
                </linearGradient>
                <linearGradient id={`${maskId}-beam`} x1="0%" y1="50%" x2="100%" y2="50%">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
                <filter id={`${maskId}-car-shadow`} x="-40%" y="-40%" width="180%" height="180%">
                  <feDropShadow dx="0" dy="3" stdDeviation="2.6" floodColor="#000000" floodOpacity="0.45" />
                </filter>
              </defs>

              {/* Subtle unfilled road preview track (also used to sample exact tangent points) */}
              <path
                ref={measurePathRef}
                d={roadPath}
                stroke="rgba(117, 117, 117, 0.14)"
                strokeWidth="30"
                strokeLinecap="butt"
              />
              <path
                d={roadPath}
                stroke="rgba(255, 255, 255, 0.55)"
                strokeWidth="2.4"
                strokeLinecap="butt"
                strokeDasharray="16 14"
              />

              {/* Scroll-revealed classic German Landstraße */}
              <g mask={`url(#${maskId})`}>
                {/* Outer asphalt shoulder */}
                <path
                  d={roadPath}
                  stroke="#111111"
                  strokeWidth="32"
                  strokeLinecap="butt"
                />
                {/* Continuous white side boundary lines */}
                <path
                  d={roadPath}
                  stroke="#FFFFFF"
                  strokeWidth="26"
                  strokeLinecap="butt"
                />
                {/* Inner dark asphalt lanes */}
                <path
                  d={roadPath}
                  stroke="#111111"
                  strokeWidth="22.5"
                  strokeLinecap="butt"
                />
                {/* Crisp white dashed center line */}
                <path
                  d={roadPath}
                  stroke="#FFFFFF"
                  strokeWidth="2.6"
                  strokeLinecap="butt"
                  strokeDasharray="16 14"
                />
              </g>

              {/* Top-down 3D Alpine White BMW 3er Touring (G21) riding the leading edge of the road */}
              <g
                ref={naviPinRef}
                style={{ opacity: 0, transition: "opacity 160ms ease-out" }}
              >
                {/* Soft headlight cones ahead (+x direction) */}
                <path
                  d="M 24 -7.5 L 54 -15 L 54 -3 L 24 -4 Z"
                  fill={`url(#${maskId}-beam)`}
                />
                <path
                  d="M 24 7.5 L 54 15 L 54 3 L 24 4 Z"
                  fill={`url(#${maskId}-beam)`}
                />

                {/* Grounded 3D car body group */}
                <g filter={`url(#${maskId}-car-shadow)`}>
                  {/* Side mirrors */}
                  <ellipse cx="7" cy="-12.2" rx="2.3" ry="1.3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.6" />
                  <ellipse cx="7" cy="12.2" rx="2.3" ry="1.3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="0.6" />

                  {/* Elongated Touring wagon chassis */}
                  <path
                    d="M -25 -9.2 C -26.5 -7.5, -26.5 7.5, -25 9.2 C -23.5 11.2, -16 11.4, -10 11.4 L 12 11.4 C 18.5 11.4, 24.5 10.2, 26.5 7.6 C 27.6 5.2, 27.6 -5.2, 26.5 -7.6 C 24.5 -10.2, 18.5 -11.4, 12 -11.4 L -10 -11.4 C -16 -11.4, -23.5 -11.2, -25 -9.2 Z"
                    fill={`url(#${maskId}-body)`}
                    stroke="#94A3B8"
                    strokeWidth="0.8"
                  />

                  {/* Subtle 3D hood character lines */}
                  <path
                    d="M 11 -6.2 L 24 -4.5 M 11 6.2 L 24 4.5"
                    stroke="#CBD5E1"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                  />

                  {/* Iconic BMW twin-kidney grille at nose */}
                  <rect x="25.6" y="-4.2" width="1.6" height="3.6" rx="0.7" fill="#111111" />
                  <rect x="25.6" y="0.6" width="1.6" height="3.6" rx="0.7" fill="#111111" />

                  {/* Front LED headlights */}
                  <path d="M 24.5 -8.4 Q 26.4 -7.5 26.2 -5.4" stroke="#E0F2FE" strokeWidth="1.6" strokeLinecap="round" />
                  <path d="M 24.5 8.4 Q 26.4 7.5 26.2 5.4" stroke="#E0F2FE" strokeWidth="1.6" strokeLinecap="round" />

                  {/* Rear BMW L-shaped red taillights */}
                  <path d="M -25.4 -8.2 L -25.4 -4.8" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M -25.4 8.2 L -25.4 4.8" stroke="#EF4444" strokeWidth="1.8" strokeLinecap="round" />

                  {/* Windshield (front glass) */}
                  <path
                    d="M 10.5 -8.5 C 12.2 -5, 12.2 5, 10.5 8.5 L 3.8 7.5 C 4.8 4, 4.8 -4, 3.8 -7.5 Z"
                    fill={`url(#${maskId}-glass)`}
                  />
                  {/* Glossy specular glint on windshield */}
                  <path d="M 9.6 -5.5 L 5.2 -2.5" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.1" strokeLinecap="round" />

                  {/* Extended Touring rear window */}
                  <path
                    d="M -18.5 -7.2 L -23 -6.6 C -23.6 -3, -23.6 3, -23 6.6 L -18.5 7.2 C -19 3, -19 -3, -18.5 -7.2 Z"
                    fill={`url(#${maskId}-glass)`}
                  />

                  {/* Side window strips (long Touring greenhouse) */}
                  <path d="M -17.5 -8.6 L 3 -8.6 L 2.2 -7.3 L -17 -7.3 Z" fill="#1E293B" />
                  <path d="M -17.5 8.6 L 3 8.6 L 2.2 7.3 L -17 7.3 Z" fill="#1E293B" />

                  {/* Elevated 3D Touring white roof panel */}
                  <rect
                    x="-18.2"
                    y="-7.1"
                    width="21.8"
                    height="14.2"
                    rx="3"
                    fill="#FFFFFF"
                    stroke="#E2E8F0"
                    strokeWidth="0.7"
                  />

                  {/* Touring signature roof rails */}
                  <path d="M -16.5 -6.1 L 1.8 -6.1" stroke="#334155" strokeWidth="0.9" strokeLinecap="round" />
                  <path d="M -16.5 6.1 L 1.8 6.1" stroke="#334155" strokeWidth="0.9" strokeLinecap="round" />

                  {/* Subtle orange Fahrschule roof bar */}
                  <rect
                    x="-3.2"
                    y="-5.2"
                    width="3.2"
                    height="10.4"
                    rx="1.2"
                    fill="#FE7D21"
                    stroke="#111111"
                    strokeWidth="0.6"
                  />

                  {/* BMW shark-fin roof antenna at rear */}
                  <path d="M -15.5 0 L -12.8 -0.8 L -12.8 0.8 Z" fill="#111111" />
                </g>
              </g>
            </svg>
          </div>

          {/* 6 Alternating Milestones */}
          <ol className="relative z-10 flex flex-col gap-16 sm:gap-24 lg:gap-28">
            {MILESTONES.map((item) => {
              const isRight = item.align === "right";
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex min-w-0 flex-col items-center ${
                    isRight ? "md:items-end md:text-right" : "md:items-start md:text-left"
                  }`}
                >
                  {/* Step indicator */}
                  <span className="mb-2 inline-flex items-center rounded-full bg-[#111111] px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-[#FFFFFF]">
                    Schritt {item.step}
                  </span>

                  {/* Giant split title with inline animated SVG icon square */}
                  <div
                    className={`flex flex-wrap items-center justify-center gap-2.5 sm:gap-4 ${
                      isRight ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    <span
                      style={{ paintOrder: "stroke fill", WebkitTextStroke: "6px #ECF0F1" }}
                      className="font-display text-[clamp(2.2rem,5.8vw,4.5rem)] uppercase leading-[1.06] tracking-[-0.02em] text-[#FE7D21]"
                    >
                      {item.leftTitle}
                    </span>

                    <motion.span
                      whileHover={{ rotate: 10, scale: 1.08 }}
                      whileInView={{ rotate: [0, -8, 4, 0] }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#111111] text-[#FE7D21] shadow-md ring-4 ring-[#ECF0F1] sm:h-16 sm:w-16"
                    >
                      {item.icon}
                    </motion.span>

                    <span
                      style={{ paintOrder: "stroke fill", WebkitTextStroke: "6px #ECF0F1" }}
                      className="font-display text-[clamp(2.2rem,5.8vw,4.5rem)] uppercase leading-[0.94] tracking-[-0.02em] text-[#FE7D21]"
                    >
                      {item.rightTitle}
                    </span>
                  </div>

                  {/* Tilted 1.5px solid #FE7D21 pill caption box */}
                  <div
                    style={{ transform: `rotate(${item.pillRotate}deg)` }}
                    className="mt-4 max-w-md rounded-full border-[1.5px] border-[#FE7D21] bg-[#ECF0F1] px-5 py-2.5 text-center text-sm font-medium leading-snug text-[#FE7D21] shadow-xs"
                  >
                    {item.caption}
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
