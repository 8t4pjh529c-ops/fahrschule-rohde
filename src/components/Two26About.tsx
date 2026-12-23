"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { INSTRUCTORS } from "@/data/driving-school";

interface StatementToken {
  text: string;
  highlight?: boolean;
}

const STATEMENT_TOKENS: StatementToken[] = [
  { text: "Bei" },
  { text: "Fahrschule" },
  { text: "Rohde" },
  { text: "bekommst" },
  { text: "du" },
  { text: "deine", highlight: true },
  { text: "volle", highlight: true },
  { text: "Aufmerksamkeit", highlight: true },
  { text: "—" },
  { text: "ohne" },
  { text: "Massenabfertigung," },
  { text: "mit" },
  { text: "klaren" },
  { text: "Absprachen" },
  { text: "und" },
  { text: "echter" },
  { text: "Ruhe" },
  { text: "auf" },
  { text: "dem" },
  { text: "Beifahrersitz" },
  { text: "im", highlight: true },
  { text: "Ammerland", highlight: true },
  { text: "&", highlight: true },
  { text: "Oldenburg.", highlight: true },
];

const FLOATING_PILLS = [
  { label: "Familiär & persönlich", rotate: -4 },
  { label: "Ausbildungsbetrieb", rotate: 3 },
  { label: "5 Profis im Team", rotate: -2 },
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
  const statementRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ["start 0.86", "end 0.48"],
  });

  const totalTokens = STATEMENT_TOKENS.length;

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
          ÜBER FAHRSCHULE ROHDE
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

        {/* 5-Personen-Team-Strip */}
        <div id="team" className="mt-20 sm:mt-24">
          <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#757575]">
                DEIN TEAM VOR ORT
              </p>
              <h2 className="mt-2 font-display text-4xl uppercase leading-[0.92] tracking-[-0.02em] text-[#111111] sm:text-5xl">
                5 PROFIS. <span className="text-[#FE7D21]">EIN ANSPRECHPARTNER-TEAM.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#757575]">
              Von der ersten Anmeldung im Büro bis zur Prüfungsfahrt — echte Menschen statt Callcenter.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INSTRUCTORS.map((person, index) => {
              const isOrangeCircle = index % 2 === 0;
              return (
                <motion.article
                  key={person.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex min-w-0 flex-col justify-between rounded-[24px] border border-[#111111]/10 bg-[#FFFFFF] p-5 shadow-xs transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        aria-hidden="true"
                        className={`flex h-13 w-13 shrink-0 items-center justify-center rounded-full font-display text-xl tracking-wide text-[#FFFFFF] ${
                          isOrangeCircle ? "bg-[#FE7D21]" : "bg-[#111111]"
                        }`}
                      >
                        {person.initials}
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-4 font-sans text-lg font-extrabold leading-tight text-[#111111]">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium leading-snug text-[#757575]">
                      {person.role}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#111111]/8 pt-4">
                    {person.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full bg-[#ECF0F1] px-2.5 py-1 text-[11px] font-semibold text-[#111111]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
