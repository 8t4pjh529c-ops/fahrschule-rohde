"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { BRANCHES, TESTIMONIALS } from "@/data/driving-school";

const DECK_ITEMS = TESTIMONIALS.slice(0, 5);
const FAN_ANGLES = [0, -4, 3, -2, 4] as const;

function getBranchShortName(branchId: string): string {
  return BRANCHES.find((b) => b.id === branchId)?.shortName ?? "Leipzig-Engelsdorf";
}

export function Two26TestimonialDeck() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % DECK_ITEMS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + DECK_ITEMS.length) % DECK_ITEMS.length);
  }, []);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-x-clip bg-[#ECF0F1] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header on #ECF0F1 */}
        <div className="mb-10 flex flex-col items-center text-center sm:mb-14">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#757575]">
            STIMMEN AUS DER FAHRSCHULE
          </p>
          <h2
            id="testimonials-heading"
            className="mt-4 font-display text-[clamp(2.8rem,8vw,6.5rem)] uppercase leading-[1.12] tracking-[-0.02em] text-[#FE7D21]"
          >
            <span className="block">SCHEINT SO,</span>
            <span className="block">ALS MÖGEN SIE UNS</span>
          </h2>
          <p className="mt-4 rounded-full border border-[#111111]/12 bg-[#FFFFFF] px-3.5 py-1 text-xs font-medium text-[#757575]">
            Beispiel-Stimmen (illustrativ)
          </p>
        </div>

        {/* Giant Rounded #FE7D21 Container */}
        <div className="relative overflow-hidden rounded-[28px] bg-[#FE7D21] p-6 sm:p-12 lg:p-16">
          {/* Subtle decorative background rings */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 400"
            fill="none"
            className="pointer-events-none absolute -top-12 -left-16 h-64 w-64 opacity-20"
          >
            <circle cx="200" cy="200" r="160" stroke="#111111" strokeWidth="2" strokeDasharray="8 8" />
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            {/* Fanned Deck + Right Vertical 5-Tick Progress Indicator */}
            <div className="relative flex w-full items-center justify-center">
              <div className="relative h-[320px] w-full max-w-[540px] sm:h-[300px]">
                {DECK_ITEMS.map((item, idx) => {
                  const offset =
                    (idx - activeIndex + DECK_ITEMS.length) % DECK_ITEMS.length;
                  const isTop = offset === 0;
                  const fanRotate = FAN_ANGLES[offset] ?? 0;
                  const translateY = offset * 8;
                  const scale = 1 - offset * 0.035;
                  const zIndex = DECK_ITEMS.length - offset;

                  return (
                    <motion.article
                      key={item.id}
                      onClick={isTop ? handleNext : undefined}
                      role={isTop ? "button" : undefined}
                      tabIndex={isTop ? 0 : -1}
                      aria-label={
                        isTop
                          ? `Stimme von ${item.author} — klicken für nächste Stimme`
                          : undefined
                      }
                      onKeyDown={
                        isTop
                          ? (e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                handleNext();
                              }
                            }
                          : undefined
                      }
                      animate={{
                        rotate: fanRotate,
                        y: translateY,
                        scale,
                        opacity: offset > 3 ? 0.65 : 1,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 24,
                      }}
                      style={{ zIndex }}
                      className={`absolute inset-0 flex flex-col justify-between rounded-[22px] border border-[#111111]/10 bg-[#FFFFFF] p-6 shadow-xl sm:p-8 ${
                        isTop ? "cursor-pointer select-none" : "pointer-events-none"
                      }`}
                    >
                      {/* Top row: Stars + License badge */}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1" aria-label={`${item.rating} von 5 Sternen`}>
                          {Array.from({ length: item.rating }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="h-4 w-4 fill-[#FE7D21] text-[#FE7D21]"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="rounded-full bg-[#111111] px-3 py-1 text-xs font-bold text-[#FFFFFF]">
                          {item.licenseClass}
                        </span>
                      </div>

                      {/* Quote */}
                      <blockquote className="my-4 font-sans text-base font-semibold leading-relaxed text-[#111111] sm:text-lg">
                        &bdquo;{item.text}&ldquo;
                      </blockquote>

                      {/* Footer: Author + Branch + Tap hint */}
                      <div className="flex items-end justify-between gap-2 border-t border-[#111111]/10 pt-4">
                        <div>
                          <p className="font-sans text-sm font-extrabold text-[#111111]">
                            {item.author}
                          </p>
                          <p className="text-xs font-medium text-[#757575]">
                            {getBranchShortName(item.branchId)} · {item.date}
                          </p>
                        </div>
                        {isTop && (
                          <span className="text-xs font-bold text-[#FE7D21]">
                            Nächste Karte →
                          </span>
                        )}
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Vertical 5-Tick Progress Indicator on the right edge */}
              <div
                role="tablist"
                aria-label="Stimmen auswählen"
                className="absolute right-0 hidden flex-col items-center gap-2 sm:flex lg:right-2"
              >
                {DECK_ITEMS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Stimme ${idx + 1} von ${DECK_ITEMS.length}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`w-2 cursor-pointer rounded-full transition-colors ${
                        isActive
                          ? "h-8 bg-[#111111]"
                          : "h-3 bg-[#FFFFFF]/55 hover:bg-[#FFFFFF]"
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Prev / Next Controls + Counter */}
            <div className="mt-10 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Vorherige Stimme"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#111111] text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#FFFFFF] hover:text-[#111111]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <span className="min-w-[4.5rem] text-center font-sans text-sm font-extrabold text-[#111111]">
                0{activeIndex + 1} / 0{DECK_ITEMS.length}
              </span>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Nächste Stimme"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#111111] text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#FFFFFF] hover:text-[#111111]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
