"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Info,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  LICENSE_CLASSES,
  PRICE_DISCLAIMER,
  type LicenseCategoryId,
  type LicenseClass,
} from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";
import { AnimatedEuro } from "@/components/MotionPrimitives";

const EUR_FORMATTER = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

const CLASS_BY_ID = new Map<string, LicenseClass>(
  LICENSE_CLASSES.map((item) => [item.id, item]),
);

const DEFAULT_PRACTICE_LESSONS: Record<string, number> = {
  "klasse-b": 20,
  "klasse-b197": 20,
  "klasse-bf17": 20,
  "klasse-b-automatik": 18,
  "klasse-a": 14,
  "klasse-a2": 14,
  "klasse-a1": 14,
  "klasse-am": 10,
  "klasse-be": 6,
  "klasse-b96": 0,
  "klasse-b196": 4,
  "seminar-asf": 0,
  "seminar-auffrischung": 4,
};

const MIN_LESSONS = 6;
const MAX_LESSONS = 40;
const APP_ADDON_PRICE = 49;
const FIRST_AID_ADDON_PRICE = 65;

type CategoryFilter = "alle" | LicenseCategoryId;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: "pkw", label: "PKW" },
  { id: "motorrad", label: "Motorrad" },
  { id: "anhaenger", label: "Anhänger" },
  { id: "seminare", label: "Seminare" },
  { id: "alle", label: "Alle" },
];

const LESSON_PRESETS = [
  { count: 12, label: "Erfahren" },
  { count: 20, label: "Standard" },
  { count: 28, label: "Extra sicher" },
] as const;

function formatEur(value: number): string {
  return EUR_FORMATTER.format(value);
}

export function CostCalculatorSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openOverlay } = useContactOverlay();
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("pkw");
  const [selectedClassId, setSelectedClassId] = useState<string>("klasse-b197");
  const [practiceLessons, setPracticeLessons] = useState<number>(
    DEFAULT_PRACTICE_LESSONS["klasse-b197"] ?? 20,
  );
  const [includeLearningApp, setIncludeLearningApp] = useState<boolean>(true);
  const [includeFirstAid, setIncludeFirstAid] = useState<boolean>(false);

  const selectedClass = CLASS_BY_ID.get(selectedClassId) ?? LICENSE_CLASSES[0];
  const isFlatRateCourse =
    selectedClass.lessonPrice === 0 && selectedClass.specialLessonPrice === 0;

  const visibleClasses =
    categoryFilter === "alle"
      ? LICENSE_CLASSES
      : LICENSE_CLASSES.filter((item) => item.category === categoryFilter);

  const effectiveLessons = isFlatRateCourse ? 0 : practiceLessons;
  const practiceCost = effectiveLessons * selectedClass.lessonPrice;
  const specialLessonsCost =
    selectedClass.specialLessonsRequired * selectedClass.specialLessonPrice;
  const schoolExamFees =
    selectedClass.examFees.theory + selectedClass.examFees.practical;
  const tuevFees = selectedClass.examFees.tuevTotal;
  const learningAppCost =
    includeLearningApp && !isFlatRateCourse ? APP_ADDON_PRICE : 0;
  const firstAidCost = includeFirstAid ? FIRST_AID_ADDON_PRICE : 0;

  const totalEstimate =
    selectedClass.baseFee +
    practiceCost +
    specialLessonsCost +
    schoolExamFees +
    learningAppCost +
    firstAidCost;

  function handleSelectClass(licenseClass: LicenseClass) {
    setSelectedClassId(licenseClass.id);
    const smartDefault = DEFAULT_PRACTICE_LESSONS[licenseClass.id] ?? 18;
    setPracticeLessons(
      smartDefault === 0
        ? MIN_LESSONS
        : Math.min(MAX_LESSONS, Math.max(MIN_LESSONS, smartDefault)),
    );
  }

  function handleStepLessons(delta: number) {
    setPracticeLessons((prev) =>
      Math.min(MAX_LESSONS, Math.max(MIN_LESSONS, prev + delta)),
    );
  }

  return (
    <section
      id="kostenrechner"
      aria-label="Transparenter Kostenrechner"
      className="section-lazy bg-[#ECF0F1] py-14 text-[#111111] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two26 Editorial Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FE7D21]">
              KOSTENRECHNER
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.75rem,8.5vw,6rem)] uppercase leading-[0.88] tracking-tight text-[#111111]">
              <span className="block">WAS KOSTET</span>
              <span className="block text-[#FE7D21]">DER SCHEIN?</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#757575] sm:text-base">
            Wähle deine Klasse, passe die geschätzten Übungsfahrten an und sieh
            sofort eine transparente Kostenübersicht — PKW-Übungsstunde:{" "}
            <strong className="text-[#111111]">
              75 € / 45 Min. (= 1 Übungsstunde)
            </strong>
            .
          </p>
        </div>

        {/* Mobile Sticky Live-Price Preview Bar */}
        <div className="sticky top-[4.5rem] z-30 mt-6 lg:hidden">
          <div className="flex items-center justify-between gap-3 rounded-[20px] bg-[#111111] px-4 py-3 text-[#ECF0F1] shadow-lg ring-1 ring-[#ECF0F1]/10">
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-[#ECF0F1]/65">
                Klasse {selectedClass.code}
                {!isFlatRateCourse ? ` · ${practiceLessons} Fahrten` : " · Paket"}
              </p>
              <p className="font-display text-2xl uppercase leading-none text-[#FE7D21] tabular-nums">
                <AnimatedEuro value={totalEstimate} prefix="≈ " />
              </p>
            </div>
            <a
              href="#kostenrechner-ergebnis"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[#FE7D21] px-3.5 py-2 text-xs font-bold text-[#111111] transition-colors active:bg-[#E56910]"
            >
              Details
              <ArrowDown className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left Panel: Clean #FFFFFF Configuration Card */}
          <div className="min-w-0 rounded-[24px] bg-[#FFFFFF] p-4 shadow-[0_12px_36px_rgba(17,17,17,0.05)] ring-1 ring-[#111111]/8 sm:p-8 lg:col-span-7">
            {/* Step 1: Category Filter + Class Selector */}
            <div className="min-w-0">
              <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                <h3 className="font-display text-xl uppercase tracking-wide text-[#111111]">
                  1. Führerscheinklasse wählen
                </h3>
                <div
                  role="tablist"
                  aria-label="Klassen-Kategorie filtern"
                  className="no-scrollbar inline-flex max-w-full flex-nowrap gap-1 overflow-x-auto rounded-full bg-[#E2E7E9] p-1"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const isActive = categoryFilter === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setCategoryFilter(tab.id)}
                        className={`relative min-h-[40px] shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] sm:min-h-0 ${
                          isActive
                            ? "text-[#111111]"
                            : "text-[#111111]/70 hover:text-[#111111]"
                        }`}
                      >
                        {isActive ? (
                          <motion.span
                            layoutId="two26-calc-cat"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 380, damping: 32 }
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

              <div
                role="radiogroup"
                aria-label="Führerscheinklasse auswählen"
                className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3"
              >
                {visibleClasses.map((item) => {
                  const isSelected = item.id === selectedClass.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectClass(item)}
                      className={`group relative flex min-h-[104px] min-w-0 flex-col items-start justify-between rounded-[16px] border-[1.5px] p-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] sm:min-h-0 sm:p-3.5 ${
                        isSelected
                          ? "border-[#FE7D21] bg-[#FE7D21]/10"
                          : "border-[#111111]/10 bg-[#ECF0F1]/55 hover:border-[#111111]/35"
                      }`}
                    >
                      <div className="w-full min-w-0">
                        <div className="flex w-full items-center justify-between gap-1.5">
                          <span className="font-display text-2xl uppercase leading-none text-[#111111] sm:text-xl">
                            {item.code}
                          </span>
                          {item.badge ? (
                            <span className="shrink-0 rounded-full bg-[#111111] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-[#FE7D21] sm:text-[10px]">
                              {item.badge.length > 10 ? "Top" : item.badge}
                            </span>
                          ) : null}
                        </div>
                        <span className="mt-1.5 block w-full truncate text-xs font-semibold text-[#111111]/85">
                          {item.name}
                        </span>
                      </div>
                      <span className="mt-2 block text-[11px] leading-snug text-[#757575] tabular-nums sm:text-xs">
                        {item.category === "pkw"
                          ? `${formatEur(item.lessonPrice)} / 45 Min.`
                          : `Grundbetrag ${formatEur(item.baseFee)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Practice Lessons Slider + Steppers */}
            <div className="mt-8 border-t border-[#111111]/10 pt-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <label
                  htmlFor="practice-lessons-slider"
                  className="font-display text-xl uppercase tracking-wide text-[#111111]"
                >
                  2. Geschätzte Übungsfahrten (à 45 Min.)
                </label>
                {isFlatRateCourse ? (
                  <span className="rounded-full bg-[#E2E7E9] px-3 py-1 text-xs font-bold text-[#111111]">
                    Komplettpaket ohne Einzelfahrten
                  </span>
                ) : (
                  <span className="font-display text-2xl uppercase text-[#FE7D21] tabular-nums">
                    {practiceLessons} Fahrten
                  </span>
                )}
              </div>

              {isFlatRateCourse ? (
                <p className="mt-3 rounded-[16px] bg-[#ECF0F1] p-4 text-sm text-[#111111]/80">
                  Die gewählte Option{" "}
                  <strong className="text-[#111111]">{selectedClass.code}</strong>{" "}
                  wird als kompaktes Paket ohne klassische Einzelfahrten abgerechnet.
                </p>
              ) : (
                <div className="mt-4">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleStepLessons(-1)}
                      disabled={practiceLessons <= MIN_LESSONS}
                      aria-label="Eine Übungsfahrt weniger"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E2E7E9] text-[#111111] transition-colors hover:bg-[#FE7D21] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="min-w-0 flex-1">
                      <input
                        id="practice-lessons-slider"
                        type="range"
                        min={MIN_LESSONS}
                        max={MAX_LESSONS}
                        step={1}
                        value={practiceLessons}
                        onChange={(event) =>
                          setPracticeLessons(Number(event.target.value))
                        }
                        aria-valuetext={`${practiceLessons} Übungsfahrten à ${formatEur(selectedClass.lessonPrice)}`}
                        className="h-3 w-full cursor-pointer appearance-none rounded-full bg-[#E2E7E9] accent-[#FE7D21]"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => handleStepLessons(1)}
                      disabled={practiceLessons >= MAX_LESSONS}
                      aria-label="Eine Übungsfahrt mehr"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#E2E7E9] text-[#111111] transition-colors hover:bg-[#FE7D21] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Tappable Quick-Preset Chips for effortless mobile thumb selection */}
                  <div className="mt-3.5 grid grid-cols-3 gap-2">
                    {LESSON_PRESETS.map((preset) => {
                      const isActive = practiceLessons === preset.count;
                      return (
                        <button
                          key={preset.count}
                          type="button"
                          onClick={() => setPracticeLessons(preset.count)}
                          className={`min-h-[40px] rounded-full border px-2 py-1.5 text-center text-xs font-bold tabular-nums transition-colors ${
                            isActive
                              ? "border-[#FE7D21] bg-[#FE7D21]/15 text-[#111111]"
                              : "border-[#111111]/10 bg-[#ECF0F1]/70 text-[#757575] hover:border-[#111111]/25 hover:text-[#111111]"
                          }`}
                        >
                          {preset.count} · {preset.label}
                        </button>
                      );
                    })}
                  </div>

                  <p className="mt-3 text-xs text-[#757575] tabular-nums">
                    Einzelpreis je Übungsstunde ({selectedClass.code}):{" "}
                    <strong className="text-[#111111]">
                      {formatEur(selectedClass.lessonPrice)} / 45 Min. (= 1 Übungsstunde)
                    </strong>{" "}
                    · Pflicht-Sonderfahrten:{" "}
                    <strong className="text-[#111111]">
                      {selectedClass.specialLessonsRequired} ×{" "}
                      {formatEur(selectedClass.specialLessonPrice)}
                    </strong>
                  </p>
                </div>
              )}
            </div>

            {/* Step 3: Toggleable Add-ons */}
            <div className="mt-8 border-t border-[#111111]/10 pt-7">
              <h3 className="font-display text-xl uppercase tracking-wide text-[#111111]">
                3. Optionale Zusatzpakete
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  role="switch"
                  aria-checked={includeLearningApp && !isFlatRateCourse}
                  disabled={isFlatRateCourse}
                  onClick={() => setIncludeLearningApp((prev) => !prev)}
                  className={`flex min-w-0 items-start justify-between gap-3 rounded-[16px] border-[1.5px] p-4 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] ${
                    includeLearningApp && !isFlatRateCourse
                      ? "border-[#FE7D21] bg-[#FE7D21]/10"
                      : "border-[#111111]/10 bg-[#ECF0F1]/55 hover:border-[#111111]/35"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block text-sm font-bold text-[#111111]">
                      Lern-App &amp; Prüfungssimulation
                    </span>
                    <span className="mt-1 block text-xs text-[#757575]">
                      Offizielle TÜV/DEKRA-Fragen &amp; Videotraining
                    </span>
                    <span className="mt-2 inline-block text-xs font-bold text-[#FE7D21] tabular-nums">
                      + {formatEur(APP_ADDON_PRICE)}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      includeLearningApp && !isFlatRateCourse
                        ? "border-[#FE7D21] bg-[#FE7D21] text-[#111111]"
                        : "border-[#757575]/40 bg-[#FFFFFF] text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                </button>

                <button
                  type="button"
                  role="switch"
                  aria-checked={includeFirstAid}
                  onClick={() => setIncludeFirstAid((prev) => !prev)}
                  className={`flex min-w-0 items-start justify-between gap-3 rounded-[16px] border-[1.5px] p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] ${
                    includeFirstAid
                      ? "border-[#FE7D21] bg-[#FE7D21]/10"
                      : "border-[#111111]/10 bg-[#ECF0F1]/55 hover:border-[#111111]/35"
                  }`}
                >
                  <div className="min-w-0">
                    <span className="block text-sm font-bold text-[#111111]">
                      Erste-Hilfe &amp; Sehtest-Paket
                    </span>
                    <span className="mt-1 block text-xs text-[#757575]">
                      Kombi-Termin in Leipzig-Engelsdorf inkl. Passfotos
                    </span>
                    <span className="mt-2 inline-block text-xs font-bold text-[#FE7D21] tabular-nums">
                      + {formatEur(FIRST_AID_ADDON_PRICE)}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                      includeFirstAid
                        ? "border-[#FE7D21] bg-[#FE7D21] text-[#111111]"
                        : "border-[#757575]/40 bg-[#FFFFFF] text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Sticky Summary: High-Contrast #111111 Card */}
          <aside
            id="kostenrechner-ergebnis"
            aria-label="Kostenaufstellung"
            aria-live="polite"
            className="min-w-0 scroll-mt-24 rounded-[24px] bg-[#111111] p-5 text-[#ECF0F1] shadow-xl sm:p-8 lg:sticky lg:top-24 lg:col-span-5"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#ECF0F1]/12 pb-5">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FE7D21]">
                  Deine Auswahl
                </p>
                <h3 className="mt-1.5 font-display text-2xl uppercase tracking-wide text-[#ECF0F1] sm:text-3xl">
                  Klasse {selectedClass.code}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#ECF0F1]/70">
                  {selectedClass.name} · Ab {selectedClass.minAge} J. ·{" "}
                  {selectedClass.durationHint}
                </p>
              </div>
              {selectedClass.badge ? (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FE7D21] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {selectedClass.badge}
                </span>
              ) : null}
            </div>

            <dl className="mt-6 space-y-3.5 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#ECF0F1]/80">
                  Grundbetrag{" "}
                  {selectedClass.theoryUnits > 0 ? (
                    <span className="text-xs text-[#757575]">
                      (inkl. {selectedClass.theoryUnits} Theorie-Einheiten)
                    </span>
                  ) : null}
                </dt>
                <dd className="shrink-0 font-semibold text-[#ECF0F1] tabular-nums">
                  {formatEur(selectedClass.baseFee)}
                </dd>
              </div>

              {!isFlatRateCourse ? (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#ECF0F1]/80">
                    Übungsstunden{" "}
                    <span className="text-xs text-[#757575] tabular-nums">
                      ({effectiveLessons} × {formatEur(selectedClass.lessonPrice)} / 45 Min.)
                    </span>
                  </dt>
                  <dd className="shrink-0 font-semibold text-[#ECF0F1] tabular-nums">
                    {formatEur(practiceCost)}
                  </dd>
                </div>
              ) : null}

              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#ECF0F1]/80">
                  Pflicht-Sonderfahrten{" "}
                  <span className="text-xs text-[#757575] tabular-nums">
                    {selectedClass.specialLessonsRequired > 0
                      ? `(${selectedClass.specialLessonsRequired} × ${formatEur(selectedClass.specialLessonPrice)})`
                      : "(nicht erforderlich)"}
                  </span>
                </dt>
                <dd className="shrink-0 font-semibold text-[#ECF0F1] tabular-nums">
                  {formatEur(specialLessonsCost)}
                </dd>
              </div>

              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#ECF0F1]/80">
                  Vorstellungsgebühren{" "}
                  <span className="text-xs text-[#757575] tabular-nums">
                    (Theorie {formatEur(selectedClass.examFees.theory)} + Praxis{" "}
                    {formatEur(selectedClass.examFees.practical)})
                  </span>
                </dt>
                <dd className="shrink-0 font-semibold text-[#ECF0F1] tabular-nums">
                  {formatEur(schoolExamFees)}
                </dd>
              </div>

              {learningAppCost > 0 ? (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#ECF0F1]/80">
                    Lern-App &amp; Prüfungssimulation
                  </dt>
                  <dd className="shrink-0 font-semibold text-[#ECF0F1] tabular-nums">
                    {formatEur(learningAppCost)}
                  </dd>
                </div>
              ) : null}

              {firstAidCost > 0 ? (
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="text-[#ECF0F1]/80">
                    Erste-Hilfe &amp; Sehtest-Paket
                  </dt>
                  <dd className="shrink-0 font-semibold text-[#ECF0F1] tabular-nums">
                    {formatEur(firstAidCost)}
                  </dd>
                </div>
              ) : null}
            </dl>

            {/* Total Box */}
            <div className="mt-6 rounded-[18px] bg-[#ECF0F1]/6 p-5 ring-1 ring-[#ECF0F1]/12">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#ECF0F1]/70">
                    Gesamtpreis (Fahrschule)
                  </p>
                  <p className="mt-0.5 text-xs text-[#757575]">
                    Unverbindlicher Richtwert
                  </p>
                </div>
                <p className="font-display text-4xl uppercase leading-none text-[#FE7D21] tabular-nums sm:text-5xl">
                  <AnimatedEuro value={totalEstimate} />
                </p>
              </div>

              {tuevFees > 0 ? (
                <p className="mt-3.5 flex items-start gap-2 border-t border-[#ECF0F1]/12 pt-3 text-xs leading-relaxed text-[#ECF0F1]/70">
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FE7D21]"
                    aria-hidden="true"
                  />
                  <span>
                    Zzgl. amtliche Prüfgebühren (TÜV/DEKRA) von ca.{" "}
                    <strong className="text-[#ECF0F1] tabular-nums">
                      {formatEur(tuevFees)}
                    </strong>{" "}
                    sowie Behördenantrag.
                  </span>
                </p>
              ) : null}
            </div>

            <button
              type="button"
              onClick={() => openOverlay(selectedClass.id)}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#FE7D21] px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#E56910] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
            >
              <span>Für Klasse {selectedClass.code} anmelden</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            </button>

            <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-[#ECF0F1]/70">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#FE7D21]" aria-hidden="true" />
              Abrechnung nur für tatsächlich gefahrene Stunden.
            </p>

            <p className="mt-3 border-t border-[#ECF0F1]/10 pt-3 text-center text-[11px] leading-relaxed text-[#757575]">
              {PRICE_DISCLAIMER}
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
