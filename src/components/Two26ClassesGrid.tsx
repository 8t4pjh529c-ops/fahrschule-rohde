"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Clock, Sparkles } from "lucide-react";
import {
  LICENSE_CLASSES,
  type LicenseCategoryId,
  type LicenseClass,
} from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";

type FilterId = "alle" | LicenseCategoryId;

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: "alle", label: "Alle" },
  { id: "pkw", label: "PKW" },
  { id: "motorrad", label: "Motorrad" },
  { id: "anhaenger", label: "Anhänger" },
  { id: "seminare", label: "Seminare" },
];

const CATEGORY_LABEL: Record<LicenseCategoryId, string> = {
  pkw: "PKW",
  motorrad: "Motorrad & Roller",
  anhaenger: "Anhänger",
  seminare: "Seminare & Extras",
};

const EUR_FORMATTER = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function formatEur(value: number): string {
  return EUR_FORMATTER.format(value);
}

type PosterTheme = "ink" | "orange" | "paper";

const POSTER_THEMES: PosterTheme[] = ["ink", "orange", "paper"];

function getPosterTheme(index: number): PosterTheme {
  return POSTER_THEMES[index % POSTER_THEMES.length];
}

function CategoryPosterMotif({
  category,
  theme,
}: {
  category: LicenseCategoryId;
  theme: PosterTheme;
}) {
  const strokeMain =
    theme === "ink"
      ? "#FE7D21"
      : theme === "orange"
        ? "#111111"
        : "#FE7D21";
  const strokeSub =
    theme === "ink"
      ? "rgba(236, 240, 241, 0.14)"
      : theme === "orange"
        ? "rgba(236, 240, 241, 0.28)"
        : "rgba(17, 17, 17, 0.1)";

  if (category === "pkw") {
    return (
      <svg
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-6 h-56 w-56 opacity-90"
      >
        <circle cx="150" cy="130" r="102" stroke={strokeSub} strokeWidth="2" />
        <path
          d="M64 220 C96 140, 172 136, 232 48"
          stroke={strokeMain}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M84 234 C116 154, 192 150, 252 62"
          stroke={strokeSub}
          strokeWidth="2"
          strokeDasharray="8 10"
          strokeLinecap="round"
        />
        <rect
          x="176"
          y="78"
          width="36"
          height="36"
          rx="8"
          transform="rotate(45 176 78)"
          stroke={strokeMain}
          strokeWidth="2.5"
        />
      </svg>
    );
  }

  if (category === "motorrad") {
    return (
      <svg
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-6 h-56 w-56 opacity-90"
      >
        <circle cx="182" cy="112" r="74" stroke={strokeSub} strokeWidth="2" />
        <circle cx="182" cy="112" r="44" stroke={strokeMain} strokeWidth="3" />
        <path
          d="M52 198 L142 108 L182 148 L244 72"
          stroke={strokeMain}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="46"
          y1="224"
          x2="230"
          y2="224"
          stroke={strokeSub}
          strokeWidth="2"
          strokeDasharray="10 8"
        />
      </svg>
    );
  }

  if (category === "anhaenger") {
    return (
      <svg
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 -top-4 h-56 w-56 opacity-90"
      >
        <rect
          x="74"
          y="58"
          width="148"
          height="92"
          rx="14"
          stroke={strokeSub}
          strokeWidth="2"
        />
        <rect
          x="104"
          y="82"
          width="96"
          height="54"
          rx="10"
          stroke={strokeMain}
          strokeWidth="3"
        />
        <line
          x1="48"
          y1="176"
          x2="236"
          y2="176"
          stroke={strokeMain}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="110" cy="176" r="14" stroke={strokeMain} strokeWidth="3" />
        <circle cx="192" cy="176" r="14" stroke={strokeSub} strokeWidth="2.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute -right-6 -top-6 h-56 w-56 opacity-90"
    >
      <polygon
        points="164,46 238,176 90,176"
        stroke={strokeMain}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polygon
        points="164,84 206,158 122,158"
        stroke={strokeSub}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <line
        x1="164"
        y1="112"
        x2="164"
        y2="138"
        stroke={strokeMain}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="164" cy="148" r="2.5" fill={strokeMain} />
    </svg>
  );
}

function ClassPosterCard({
  cls,
  index,
  onRegister,
}: {
  cls: LicenseClass;
  index: number;
  onRegister: (classId: string) => void;
}) {
  const theme = getPosterTheme(index);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const posterClasses =
    theme === "ink"
      ? "bg-[#111111] text-[#ECF0F1]"
      : theme === "orange"
        ? "bg-[#FE7D21] text-[#111111]"
        : "bg-[#FFFFFF] text-[#111111] ring-1 ring-[#111111]/10";

  const agePillClasses =
    theme === "ink"
      ? "bg-[#ECF0F1]/12 text-[#ECF0F1]"
      : theme === "orange"
        ? "bg-[#111111] text-[#ECF0F1]"
        : "bg-[#E2E7E9] text-[#111111]";

  const badgePillClasses =
    theme === "ink"
      ? "bg-[#FE7D21] text-[#111111]"
      : theme === "orange"
        ? "bg-[#ECF0F1] text-[#111111]"
        : "bg-[#111111] text-[#FE7D21]";

  const codeClasses =
    theme === "ink"
      ? "text-[#ECF0F1]"
      : theme === "orange"
        ? "text-[#111111]"
        : "text-[#111111]";

  const accentBarClasses =
    theme === "ink"
      ? "bg-[#FE7D21]"
      : theme === "orange"
        ? "bg-[#111111]"
        : "bg-[#FE7D21]";

  const subTextClasses =
    theme === "ink"
      ? "text-[#ECF0F1]/75"
      : theme === "orange"
        ? "text-[#111111]/80"
        : "text-[#757575]";

  const avatarClasses =
    index % 2 === 0
      ? "bg-[#111111] text-[#ECF0F1]"
      : "bg-[#FE7D21] text-[#111111]";

  const isPkw = cls.category === "pkw";
  const richtwertText = isPkw
    ? `${formatEur(cls.lessonPrice)} / 45 Min. (= 1 Übungsstunde)`
    : cls.baseFee > 0
      ? `Grundbetrag ab ${formatEur(cls.baseFee)}`
      : cls.lessonPrice > 0
        ? `${formatEur(cls.lessonPrice)} / 45 Min.`
        : "Individuell auf Anfrage";

  return (
    <article className="group flex min-w-0 flex-col">
      {/* Upper Two26 Portrait Graphic Poster */}
      <div
        onClick={() => setIsDetailsOpen((prev) => !prev)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setIsDetailsOpen((prev) => !prev);
          }
        }}
        role="button"
        tabIndex={0}
        aria-expanded={isDetailsOpen}
        aria-label={`Details zu Klasse ${cls.code} (${cls.name}) anzeigen`}
        className={`relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[20px] p-5 sm:p-6 flex flex-col justify-between select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] ${posterClasses}`}
      >
        {/* Minimal Swiss Geometric SVG Motif */}
        <CategoryPosterMotif category={cls.category} theme={theme} />

        {/* Subtle Swiss Hairline Grid Accent */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-5 top-16 h-px ${
            theme === "ink" ? "bg-[#ECF0F1]/12" : "bg-[#111111]/12"
          }`}
        />

        {/* Top Bar: Min-Age & Optional Badge */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider tabular-nums ${agePillClasses}`}
          >
            Ab {cls.minAge} J.
          </span>
          {cls.badge ? (
            <span
              className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${badgePillClasses}`}
            >
              {cls.badge}
            </span>
          ) : (
            <span
              className={`text-[11px] font-bold uppercase tracking-[0.18em] ${subTextClasses}`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
        </div>

        {/* Center Giant Display Typography */}
        <div className="relative z-10 my-auto py-4">
          <span
            className={`mb-3 block h-1.5 w-10 rounded-full ${accentBarClasses}`}
            aria-hidden="true"
          />
          <p
            className={`font-display uppercase leading-[0.86] tracking-tight ${
              cls.code.length >= 4
                ? "text-[clamp(3.75rem,8vw,5.25rem)]"
                : "text-[clamp(4.75rem,10vw,6.75rem)]"
            } ${codeClasses}`}
          >
            {cls.code}
          </p>
          <p
            className={`mt-3 max-w-[22ch] text-sm font-semibold leading-snug ${subTextClasses}`}
          >
            {cls.name}
          </p>
        </div>

        {/* Bottom Poster Meta */}
        <div className="relative z-10 flex items-center justify-between gap-2 border-t border-current/15 pt-3.5 text-xs font-semibold">
          <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {isPkw ? `${formatEur(cls.lessonPrice)} / 45 Min.` : cls.durationHint}
            </span>
          </span>
          <span className="shrink-0 text-[11px] font-bold uppercase tracking-wider opacity-80">
            Details +
          </span>
        </div>

        {/* Hover / Focus / Tap Editorial Details Overlay */}
        <div
          className={`absolute inset-0 z-20 flex flex-col justify-between bg-[#111111] p-5 text-[#ECF0F1] transition-[opacity,transform] duration-300 sm:p-6 ${
            isDetailsOpen
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-3xl uppercase leading-none text-[#FE7D21]">
                {cls.code}
              </span>
              <span className="rounded-full bg-[#ECF0F1]/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#ECF0F1]">
                Ab {cls.minAge} Jahren
              </span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#ECF0F1]/75">
              {cls.description}
            </p>

            <ul className="mt-4 space-y-2">
              {cls.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-xs leading-snug text-[#ECF0F1]/90"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FE7D21]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#ECF0F1]/15 pt-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                Richtwert
              </span>
              <span className="text-xs font-bold text-[#FE7D21] tabular-nums">
                {richtwertText}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#ECF0F1]/60">
              Dauer: {cls.durationHint} · Unverbindlicher Richtwert
            </p>
          </div>
        </div>
      </div>

      {/* Lower Two26 Card Footer Strip */}
      <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-xs uppercase tracking-wider ${avatarClasses}`}
          >
            {cls.code.slice(0, 4)}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-bold uppercase tracking-tight text-[#111111]">
              {cls.name}
            </h3>
            <p className="truncate text-xs font-semibold uppercase tracking-[0.14em] text-[#FE7D21]">
              {isPkw
                ? `${CATEGORY_LABEL[cls.category]} · ${formatEur(cls.lessonPrice)} / 45 Min.`
                : CATEGORY_LABEL[cls.category]}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onRegister(cls.id)}
          aria-label={`Für Klasse ${cls.code} (${cls.name}) anmelden`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111] transition-colors hover:bg-[#E56910] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
        >
          <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function Two26ClassesGrid() {
  const prefersReducedMotion = useReducedMotion();
  const { openOverlay } = useContactOverlay();
  const [activeFilter, setActiveFilter] = useState<FilterId>("alle");
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [showCompare, setShowCompare] = useState<boolean>(false);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  const visibleClasses =
    activeFilter === "alle"
      ? LICENSE_CLASSES
      : LICENSE_CLASSES.filter((item) => item.category === activeFilter);

  const handleFilterChange = (nextFilter: FilterId) => {
    setActiveFilter(nextFilter);
    setActiveSlide(0);
    carouselRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || visibleClasses.length <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;
    const progress = el.scrollLeft / maxScroll;
    const idx = Math.round(progress * (visibleClasses.length - 1));
    setActiveSlide(Math.max(0, Math.min(visibleClasses.length - 1, idx)));
  };

  const scrollToSlide = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[idx] as HTMLElement | undefined;
    if (child) {
      el.scrollTo({
        left: child.offsetLeft - 16,
        behavior: "smooth",
      });
    }
    setActiveSlide(idx);
  };

  return (
    <section
      id="klassen"
      aria-label="Unsere Führerscheinklassen"
      className="bg-[#ECF0F1] py-14 text-[#111111] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Two26 Header */}
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FE7D21]">
              FÜHRERSCHEINKLASSEN
            </p>
          </div>

          <h2 className="mt-5 text-center font-display text-[clamp(3.25rem,11vw,7.75rem)] uppercase leading-[0.88] tracking-tight text-[#111111]">
            <span className="block">UNSERE</span>
            <span className="block text-[#FE7D21]">KLASSEN</span>
          </h2>
        </div>

        {/* Category Filter Pill Bar (single-row horizontal swipe on mobile) */}
        <div className="mt-8 flex justify-center sm:mt-12">
          <div
            role="tablist"
            aria-label="Führerscheinklassen filtern"
            className="no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full bg-[#E2E7E9] p-1.5 sm:flex-wrap sm:justify-center"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab.id)}
                  className={`relative min-h-[44px] shrink-0 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] sm:min-h-0 sm:px-5 sm:text-xs ${
                    isActive
                      ? "text-[#111111]"
                      : "text-[#111111]/70 hover:text-[#111111]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="two26-class-filter"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 400, damping: 32 }
                      }
                      className="absolute inset-0 rounded-full bg-[#FE7D21]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile swipe cue */}
        <p className="mt-5 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-[#757575] sm:hidden">
          ← Zum Entdecken wischen →
        </p>

        {/* Mobile horizontal swipe carousel / Desktop 3-Column Portrait Graphic Poster Grid */}
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          aria-live="polite"
          className="no-scrollbar -mx-4 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:mt-12 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3"
        >
          {visibleClasses.map((cls, idx) => (
            <div
              key={cls.id}
              className="w-[82vw] max-w-[320px] shrink-0 snap-center sm:w-auto sm:max-w-none"
            >
              <ClassPosterCard
                cls={cls}
                index={idx}
                onRegister={openOverlay}
              />
            </div>
          ))}
        </div>

        {/* Mobile Carousel Pagination Dots + Live Counter */}
        {visibleClasses.length > 1 ? (
          <div className="mt-2 flex items-center justify-center gap-3 sm:hidden">
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Klassen-Karte wählen">
              {visibleClasses.map((cls, idx) => {
                const isCurrent = idx === activeSlide;
                return (
                  <button
                    key={cls.id}
                    type="button"
                    aria-label={`Zu Klasse ${cls.code} (${idx + 1} von ${visibleClasses.length})`}
                    aria-selected={isCurrent}
                    role="tab"
                    onClick={() => scrollToSlide(idx)}
                    className={`h-2 rounded-full transition-colors ${
                      isCurrent
                        ? "w-5 bg-[#FE7D21]"
                        : "w-2 bg-[#111111]/20"
                    }`}
                  />
                );
              })}
            </div>
            <span className="rounded-full bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[#111111] shadow-xs">
              {activeSlide + 1} / {visibleClasses.length}
            </span>
          </div>
        ) : null}

        {/* Interactive B vs. B197 Direct Comparison */}
        <div className="mt-12 rounded-[24px] bg-[#FFFFFF] p-5 shadow-[0_12px_36px_rgba(17,17,17,0.05)] ring-1 ring-[#111111]/8 sm:mt-16 sm:p-7">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            aria-expanded={showCompare}
            className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
          >
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#FE7D21]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Häufigste Entscheidung
              </span>
              <h3 className="mt-1 font-display text-2xl uppercase leading-[1.06] tracking-tight text-[#111111] sm:text-3xl">
                Klasse B vs. B197 — Was passt zu dir?
              </h3>
            </div>
            <span
              aria-hidden="true"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ECF0F1] text-[#111111] transition-transform duration-200 ${
                showCompare ? "rotate-180 bg-[#FE7D21] text-[#FFFFFF]" : ""
              }`}
            >
              <ChevronDown className="h-5 w-5" />
            </span>
          </button>

          <AnimatePresence initial={false}>
            {showCompare ? (
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#111111]/10 pt-6 md:grid-cols-2">
                  {/* Klasse B */}
                  <div className="flex flex-col justify-between rounded-[20px] bg-[#ECF0F1] p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-3xl uppercase text-[#111111]">
                          KLASSE B
                        </span>
                        <span className="rounded-full bg-[#FFFFFF] px-3 py-1 text-[11px] font-bold text-[#111111] tabular-nums">
                          75 € / 45 Min.
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#757575]">
                        Klassische Schaltausbildung
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-[#111111]/85">
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                          <span>Komplette Ausbildung &amp; Prüfung auf Schaltwagen</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                          <span>Keine Einschränkung — Schalter &amp; Automatik weltweit</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" aria-hidden="true" />
                          <span>Ideal, wenn du von Anfang an klassisch schalten willst</span>
                        </li>
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => openOverlay("klasse-b")}
                      className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#FE7D21] hover:text-[#111111]"
                    >
                      <span>Klasse B anfragen</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Klasse B197 */}
                  <div className="flex flex-col justify-between rounded-[20px] border-2 border-[#FE7D21] bg-[#111111] p-5 text-[#ECF0F1]">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-3xl uppercase text-[#FE7D21]">
                            KLASSE B197
                          </span>
                          <span className="rounded-full bg-[#FE7D21] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#111111]">
                            Beliebt
                          </span>
                        </div>
                        <span className="rounded-full bg-[#FFFFFF]/10 px-3 py-1 text-[11px] font-bold text-[#ECF0F1] tabular-nums">
                          75 € / 45 Min.
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#ECF0F1]/70">
                        Automatik lernen, Schalter &amp; Automatik fahren
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-[#ECF0F1]/90">
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FE7D21]" aria-hidden="true" />
                          <span>Entspannte Prüfung im Automatikfahrzeug (kein Abwürgen!)</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FE7D21]" aria-hidden="true" />
                          <span>Mind. 10 Schaltstunden + 15 Min. Testfahrt mit Stefan Rohde</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FE7D21]" aria-hidden="true" />
                          <span>Volle Berechtigung für Schalt- &amp; Automatikwagen</span>
                        </li>
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => openOverlay("klasse-b197")}
                      className="mt-5 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FE7D21] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#E56910]"
                    >
                      <span>Klasse B197 anfragen</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Two26 Projects-End Statement */}
        <div className="mt-16 flex flex-col items-center text-center sm:mt-28">
          <div className="relative mx-auto max-w-5xl py-6">
            <p className="font-display text-[clamp(2.5rem,8vw,6.25rem)] uppercase leading-[1.06] tracking-tight text-[#FE7D21]">
              <span className="block">WIR KÖNNTEN NOCH</span>
              <span className="block">WEITERMACHEN, ABER</span>
              <span className="block">RECHNEN WIR LIEBER.</span>
            </p>

            {/* 3 Tilted #111111 Capsule Pills */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:mt-0">
              <span className="inline-flex -rotate-3 items-center rounded-full bg-[#111111] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#ECF0F1] shadow-md sm:absolute sm:-top-1 sm:left-8">
                {LICENSE_CLASSES.length} Klassen
              </span>
              <span className="inline-flex rotate-2 items-center rounded-full bg-[#111111] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#ECF0F1] shadow-md sm:absolute sm:right-6 sm:top-1/2 sm:-translate-y-1/2">
                Transparent
              </span>
              <span className="inline-flex -rotate-2 items-center rounded-full bg-[#111111] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#ECF0F1] shadow-md sm:absolute sm:-bottom-1 sm:left-1/4">
                Ohne Stress
              </span>
            </div>
          </div>

          <a
            href="#kostenrechner"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#111111] py-2 pl-6 pr-2 text-sm font-bold uppercase tracking-wider text-[#ECF0F1] transition-colors hover:bg-[#111111]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
          >
            <span>Kosten berechnen</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111]">
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
