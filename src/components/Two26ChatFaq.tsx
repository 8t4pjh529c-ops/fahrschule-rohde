"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Plus, Sparkles } from "lucide-react";
import { FAQS } from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";

export function Two26ChatFaq() {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [showCompare, setShowCompare] = useState<boolean>(false);
  const { openOverlay } = useContactOverlay();

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-lazy relative overflow-x-clip bg-[#ECF0F1] py-14 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column (42% -> 5 cols) */}
          <div className="flex min-w-0 flex-col justify-between gap-10 lg:sticky lg:top-28 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#757575]">
                HÄUFIGE FRAGEN
              </p>
              <h2
                id="faq-heading"
                className="mt-4 font-display text-[clamp(2.8rem,6.5vw,5.25rem)] uppercase leading-[0.9] tracking-[-0.02em] text-[#FE7D21]"
              >
                <span className="block">WAS DU</span>
                <span className="block">VIELLEICHT FRAGST</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#757575]">
                Kurz und ehrlich beantwortet. Noch etwas offen? Ruf direkt an oder starte deine unverbindliche Anfrage.
              </p>

              <button
                type="button"
                onClick={() => openOverlay()}
                className="group mt-6 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#111111] py-2 pr-2 pl-5 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#FE7D21]"
              >
                <span>Jetzt starten</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111] transition-transform duration-200 group-hover:rotate-12 group-hover:bg-[#111111] group-hover:text-[#FFFFFF]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </div>

            {/* Playful minimalist B&W sleeping traffic cone SVG + bold #FE7D21 cartoon arrow */}
            <div aria-hidden="true" className="relative mt-2 max-w-[260px] select-none">
              <svg viewBox="0 0 260 190" fill="none" className="h-auto w-full">
                {/* Bold #FE7D21 cartoon curved arrow pointing to the sleeping cone */}
                <path
                  d="M22 30 C 62 24, 92 48, 96 86"
                  stroke="#FE7D21"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <path
                  d="M82 76 L 97 92 L 109 73"
                  stroke="#FE7D21"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Floating ZZZ */}
                <text
                  x="176"
                  y="54"
                  fill="#111111"
                  fontSize="16"
                  fontWeight="800"
                  letterSpacing="0.08em"
                >
                  Z
                </text>
                <text
                  x="194"
                  y="40"
                  fill="#111111"
                  fontSize="21"
                  fontWeight="800"
                  letterSpacing="0.08em"
                >
                  Z
                </text>
                <text
                  x="216"
                  y="24"
                  fill="#FE7D21"
                  fontSize="26"
                  fontWeight="800"
                  letterSpacing="0.08em"
                >
                  Z
                </text>

                {/* Ground shadow */}
                <ellipse cx="145" cy="166" rx="68" ry="10" fill="#111111" fillOpacity="0.1" />

                {/* Traffic cone base */}
                <rect
                  x="88"
                  y="150"
                  width="114"
                  height="16"
                  rx="8"
                  fill="#FFFFFF"
                  stroke="#111111"
                  strokeWidth="3.5"
                />

                {/* Cone body (tilted gently as if snoozing) */}
                <path
                  d="M134 52 C138 42, 152 42, 156 52 L182 150 H108 L134 52 Z"
                  fill="#FFFFFF"
                  stroke="#111111"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Reflective stripe 1 */}
                <path
                  d="M125 86 H165 L169 102 H121 L125 86 Z"
                  fill="#111111"
                />
                {/* Reflective stripe 2 */}
                <path
                  d="M116 120 H174 L178 135 H112 L116 120 Z"
                  fill="#111111"
                />

                {/* Closed sleeping eyes + calm mouth */}
                <path
                  d="M132 110 Q137 115 142 110"
                  stroke="#111111"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <path
                  d="M148 110 Q153 115 158 110"
                  stroke="#111111"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <circle cx="145" cy="117" r="2" fill="#111111" />
              </svg>
            </div>
          </div>

          {/* Right Column (58% -> 7 cols): iMessage-style chat bubble accordion */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex flex-col gap-3.5">
              {FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                const panelId = `faq-answer-${faq.id}`;

                return (
                  <div key={faq.id} className="flex min-w-0 flex-col gap-2.5">
                    {/* Right-aligned Question Bubble */}
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => handleToggle(faq.id)}
                      className={`ml-auto flex w-full max-w-[92%] cursor-pointer items-center justify-between gap-4 rounded-3xl rounded-tr-md border-[1.5px] px-5 py-3.5 text-left transition-colors sm:max-w-[86%] sm:px-6 sm:py-4 ${
                        isOpen
                          ? "border-[#FE7D21] bg-[#FFFFFF] text-[#111111] shadow-xs"
                          : "border-transparent bg-[#E2E7E9] text-[#111111] hover:bg-[#FFFFFF]"
                      }`}
                    >
                      <span className="font-sans text-sm font-semibold leading-snug sm:text-base">
                        {faq.question}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                          isOpen
                            ? "rotate-45 bg-[#FE7D21] text-[#FFFFFF]"
                            : "bg-[#111111]/10 text-[#111111]"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Left-aligned Answer Bubble with circular #FE7D21 'R' avatar */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="flex items-end gap-3 pt-0.5 pb-2 pr-4 sm:pr-10">
                            <span
                              aria-hidden="true"
                              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FE7D21] font-display text-lg text-[#FFFFFF] shadow-xs"
                            >
                              R
                            </span>
                            <div className="min-w-0 rounded-3xl rounded-tl-md border border-[#111111]/10 bg-[#FFFFFF] px-5 py-4 text-sm leading-relaxed text-[#111111] shadow-xs sm:px-6 sm:text-[15px]">
                              {faq.answer}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive B vs. B197 Direct Comparison inside FAQ */}
        <div className="mt-14 rounded-[24px] bg-[#FFFFFF] p-5 shadow-[0_12px_36px_rgba(17,17,17,0.05)] ring-1 ring-[#111111]/8 sm:mt-20 sm:p-7">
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
      </div>
    </section>
  );
}
