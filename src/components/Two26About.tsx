"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { BRANCHES, INSTRUCTORS, SCHOOL_INFO } from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";

interface StatementToken {
  text: string;
  highlight?: boolean;
}

const STATEMENT_TOKENS: StatementToken[] = [
  { text: "Bei" },
  { text: "Fahrschule" },
  { text: "Stefan" },
  { text: "Rohde" },
  { text: "bekommst" },
  { text: "du" },
  { text: "persönliche", highlight: true },
  { text: "1:1-Betreuung", highlight: true },
  { text: "—" },
  { text: "ohne" },
  { text: "Fahrlehrer-Wechsel," },
  { text: "mit" },
  { text: "klaren" },
  { text: "Absprachen" },
  { text: "und" },
  { text: "echter" },
  { text: "Ruhe" },
  { text: "auf" },
  { text: "dem" },
  { text: "Beifahrersitz" },
  { text: "in", highlight: true },
  { text: "Leipzig-Engelsdorf.", highlight: true },
];

const FLOATING_PILLS = [
  { label: "Persönlich 1:1", rotate: -4 },
  { label: "Leipzig-Engelsdorf", rotate: 3 },
  { label: "75 € / 45 Min. PKW", rotate: -2 },
] as const;

interface ScrollWordProps {
  token: StatementToken;
  progress: MotionValue<number>;
  range: [number, number];
}

function ScrollWord({ token, progress, range }: ScrollWordProps) {
  const color = useTransform(
    progress,
    range,
    ["rgba(17,17,17,0.18)", token.highlight ? "#FE7D21" : "#111111"],
  );

  return (
    <motion.span style={{ color }} className="inline-block">
      {token.text}
    </motion.span>
  );
}

export function Two26About() {
  const { openOverlay } = useContactOverlay();
  const statementRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.86", "end 0.48"],
  });

  const totalTokens = STATEMENT_TOKENS.length;
  const instructor = INSTRUCTORS[0];
  const branch = BRANCHES[0];

  return (
    <section
      id="ueber-uns"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip bg-[#ECF0F1] py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow */}
        <p
          id="about-heading"
          className="text-center text-xs font-bold uppercase tracking-[0.22em] text-[#757575]"
        >
          ÜBER FAHRSCHULE STEFAN ROHDE
        </p>

        {/* Scroll-Scrubbed Word-Fill Statement */}
        <div
          ref={statementRef}
          className="mx-auto mt-8 max-w-5xl text-center sm:mt-10"
        >
          <p className="flex flex-wrap justify-center gap-x-[0.28em] gap-y-[0.12em] font-sans text-3xl font-bold leading-[1.08] tracking-[-0.03em] sm:text-5xl lg:text-[4rem]">
            {STATEMENT_TOKENS.map((token, idx) => {
              const start = idx / totalTokens;
              const end = Math.min(1, (idx + 1.4) / totalTokens);
              return (
                <ScrollWord
                  key={`${token.text}-${idx}`}
                  token={token}
                  progress={scrollYProgress}
                  range={[start, end]}
                />
              );
            })}
          </p>
        </div>

        {/* 3 Tilted #FE7D21 Floating Pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:mt-14 sm:gap-5">
          {FLOATING_PILLS.map((pill, idx) => (
            <motion.span
              key={pill.label}
              initial={{ opacity: 0, y: 20, scale: 0.9, rotate: pill.rotate - 6 }}
              whileInView={{ opacity: 1, y: 0, scale: 1, rotate: pill.rotate }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 22,
                delay: idx * 0.1,
              }}
              className="inline-flex items-center rounded-full bg-[#FE7D21] px-5 py-2 text-xs font-bold text-[#FFFFFF] shadow-sm sm:text-sm"
            >
              {pill.label}
            </motion.span>
          ))}
        </div>

        {/* Single-Instructor Editorial Spotlight Card */}
        <div id="team" className="mt-20 sm:mt-24">
          <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#757575]">
                DEIN FAHRLEHRER VOR ORT
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase leading-[0.92] tracking-[-0.02em] text-[#111111] sm:text-5xl">
                EIN FAHRLEHRER.{" "}
                <span className="text-[#FE7D21]">VOLLE 1:1-BETREUUNG.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#757575]">
              Von der ersten Anmeldung bis zur Prüfungsfahrt — ein fester
              Ansprechpartner statt Massenbetrieb.
            </p>
          </div>

          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#111111]/10 bg-[#FFFFFF] shadow-sm lg:grid-cols-12"
          >
            {/* Left High-Contrast Monogram Panel */}
            <div className="relative flex flex-col justify-between bg-[#111111] p-7 text-[#ECF0F1] sm:p-9 lg:col-span-4">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-[#FE7D21] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                  Inhaber &amp; Fahrlehrer
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#ECF0F1]/55">
                  1:1
                </span>
              </div>

              <div className="my-8 flex items-center gap-5">
                <div
                  aria-hidden="true"
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-[#FE7D21] font-display text-4xl tracking-wide text-[#111111] shadow-md"
                >
                  {instructor.initials}
                </div>
                <div>
                  <h3 className="font-display text-3xl uppercase leading-none tracking-tight text-[#FFFFFF] sm:text-4xl">
                    {instructor.name}
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold uppercase tracking-wider text-[#FE7D21]">
                    Leipzig-Engelsdorf
                  </p>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#ECF0F1]/12 pt-4 text-xs text-[#ECF0F1]/80">
                <p className="flex items-center gap-2">
                  <MapPin
                    className="h-3.5 w-3.5 shrink-0 text-[#FE7D21]"
                    aria-hidden="true"
                  />
                  <span>
                    {branch.street}, {branch.postalCode} {branch.city}
                  </span>
                </p>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="inline-flex items-center gap-2 font-bold text-[#FFFFFF] transition-colors hover:text-[#FE7D21]"
                >
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-[#FE7D21]"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{SCHOOL_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Right Editorial Bio & Specialties */}
            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FE7D21]">
                  {instructor.role}
                </p>
                <blockquote className="mt-4 font-sans text-xl font-bold leading-snug text-[#111111] sm:text-2xl">
                  &bdquo;{instructor.quote}&ldquo;
                </blockquote>

                <div className="mt-6 flex flex-wrap gap-2">
                  {instructor.specialties.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full bg-[#ECF0F1] px-3.5 py-1.5 text-xs font-bold text-[#111111]"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#111111]/10 pt-6">
                <div className="text-xs text-[#757575]">
                  <span className="font-bold text-[#111111]">
                    PKW-Übungsstunde: 75 € / 45 Min.
                  </span>{" "}
                  · Mo &amp; Mi 17:00 – 19:00 Uhr vor Ort
                </div>
                <button
                  type="button"
                  onClick={() => openOverlay()}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#111111] py-2 pr-2 pl-5 text-xs font-bold uppercase tracking-wider text-[#FFFFFF] transition-colors hover:bg-[#FE7D21] hover:text-[#111111]"
                >
                  <span>Kennenlernen</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111] transition-transform duration-200 group-hover:rotate-12 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
