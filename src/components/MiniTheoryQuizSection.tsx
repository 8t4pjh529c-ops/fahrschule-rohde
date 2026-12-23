"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useContactOverlay } from "@/components/OverlayProvider";
import { BrandConfettiBurst } from "@/components/MotionPrimitives";

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface QuizOption {
  id: string;
  label: string;
}

interface QuizQuestion {
  id: string;
  topic: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q-bremsweg",
    topic: "Faustformel · Bremsweg",
    question:
      "Wie lang ist der normale Bremsweg nach der Faustformel bei 50 km/h?",
    options: [
      { id: "a", label: "15 Meter" },
      { id: "b", label: "25 Meter" },
      { id: "c", label: "40 Meter" },
    ],
    correctOptionId: "b",
    explanation:
      "Faustformel normaler Bremsweg: (Geschwindigkeit ÷ 10) × (Geschwindigkeit ÷ 10). Bei 50 km/h ergibt das 5 × 5 = 25 Meter (ohne Reaktionsweg).",
  },
  {
    id: "q-b197",
    topic: "Klasse B197 · Regelung",
    question:
      "Was gilt nach bestandener praktischer Prüfung mit der Schlüsselzahl B197?",
    options: [
      {
        id: "a",
        label:
          "Mind. 10 Schaltstunden + 15 Min. Testfahrt — danach Schalt- & Automatik-Berechtigung.",
      },
      {
        id: "b",
        label:
          "Du darfst dauerhaft ausschließlich Automatik- und Elektrofahrzeuge fahren.",
      },
      {
        id: "c",
        label:
          "Nach 2 Jahren Probezeit ist eine zweite praktische Prüfung auf Schaltung Pflicht.",
      },
    ],
    correctOptionId: "a",
    explanation:
      "Bei B197 weist du deine Schaltkompetenz in mind. 10 Fahrstunden à 45 Min. und einer 15-minütigen Testfahrt nach — die TÜV-Prüfung fährst du entspannt im Automatik- oder E-Auto.",
  },
  {
    id: "q-reissverschluss",
    topic: "StVO § 7 · Reißverschlussverfahren",
    question:
      "Wann ordnest du dich beim Reißverschlussverfahren auf die weiterführende Spur ein?",
    options: [
      {
        id: "a",
        label:
          "Sofort beim ersten Hinweisschild rund 200 Meter vor der Engstelle.",
      },
      {
        id: "b",
        label:
          "Erst unmittelbar vor der Engstelle im Wechsel mit den Fahrzeugen neben dir.",
      },
      {
        id: "c",
        label:
          "Nur dann, wenn die benachbarte Fahrspur komplett zum Stillstand gekommen ist.",
      },
    ],
    correctOptionId: "b",
    explanation:
      "Nach § 7 Abs. 4 StVO fährst du bis unmittelbar vor das Hindernis vor und fädelst dich dort im Wechsel ein — so bleibt der Verkehr flüssig.",
  },
];

function getResultMeta(score: number): {
  badge: string;
  headline: string;
  copy: string;
} {
  if (score === 3) {
    return {
      badge: "Prüfungsreif!",
      headline: "Starke Leistung — alle 3 Fragen sitzen.",
      copy: "Du bringst schon richtig gutes Basiswissen mit. In unseren kompakten Theorie-Abenden machen wir dich in Rekordzeit bereit für 0 Fehlerpunkte.",
    };
  }
  if (score === 2) {
    return {
      badge: "Fast perfekt!",
      headline: "Nur ein Detail fehlte zur vollen Punktzahl.",
      copy: "Du bist schon nah dran. Mit praxisnahen Beispielen aus dem Verkehr in Leipzig-Engelsdorf und rund um Leipzig schließt du die letzten Lücken mühelos.",
    };
  }
  return {
    badge: "Guter Start!",
    headline: "Genau dafür sind wir da.",
    copy: "Kein Stress — genau diese StVO-Regeln und Faustformeln üben wir Schritt für Schritt im lockeren Theorieunterricht, bis jede Frage sitzt.",
  };
}

export function MiniTheoryQuizSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openOverlay } = useContactOverlay();
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOptionId !== null;
  const isCorrect = selectedOptionId === currentQuestion.correctOptionId;
  const progressPercent = isFinished
    ? 100
    : Math.round(
        ((currentIndex + (hasAnswered ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100,
      );
  const resultMeta = getResultMeta(score);

  function handleSelectOption(optionId: string) {
    if (hasAnswered) return;
    setSelectedOptionId(optionId);
    if (optionId === currentQuestion.correctOptionId) {
      setScore((prev) => prev + 1);
    }
  }

  function handleNext() {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
    } else {
      setIsFinished(true);
    }
  }

  function handleRestart() {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setScore(0);
    setIsFinished(false);
  }

  return (
    <section
      id="theorie-check"
      aria-label="30-Sekunden Mini-Theorie-Check"
      className="section-lazy bg-[#ECF0F1] py-14 text-[#111111] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two26 Editorial Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FE7D21]">
              30-SEKUNDEN-CHECK
            </p>
            <h2 className="mt-3 font-display text-[clamp(2.75rem,8.5vw,6rem)] uppercase leading-[1.06] tracking-tight text-[#111111]">
              <span className="block">BEREIT FÜR</span>
              <span className="block text-[#FE7D21]">DIE THEORIE?</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#757575] sm:text-base">
            Teste dein Wissen in drei typischen Prüfungsfragen aus StVO und
            Fahrschulpraxis — sofortige Auswertung inklusive.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left / Main: Clean #FFFFFF Quiz Card with Two26 Chat-Bubble Options */}
          <div className="min-w-0 rounded-[24px] bg-[#FFFFFF] p-5 shadow-[0_12px_36px_rgba(17,17,17,0.05)] ring-1 ring-[#111111]/8 sm:p-8 lg:col-span-7">
            {/* Progress Header */}
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#FE7D21]">
                {isFinished
                  ? "Auswertung abgeschlossen"
                  : currentQuestion.topic}
              </span>
              <span className="rounded-full bg-[#E2E7E9] px-3 py-1 text-xs font-bold text-[#111111] tabular-nums">
                {isFinished
                  ? `${QUIZ_QUESTIONS.length} / ${QUIZ_QUESTIONS.length}`
                  : `${currentIndex + 1} / ${QUIZ_QUESTIONS.length}`}
              </span>
            </div>

            {/* Progress Bar */}
            <div
              aria-hidden="true"
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#E2E7E9]"
            >
              <motion.div
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.4, ease: EASE_OUT_EXPO }
                }
                className="h-full rounded-full bg-[#FE7D21]"
              />
            </div>

            <div className="mt-6">
              <AnimatePresence mode="wait">
                {!isFinished ? (
                  <motion.div
                    key={currentQuestion.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 14 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: -14 }
                    }
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  >
                    {/* Question Bubble */}
                    <h3 className="font-sans text-lg font-bold leading-snug text-[#111111] sm:text-2xl">
                      {currentQuestion.question}
                    </h3>

                    {/* Two26 Chat-Bubble Answer Options */}
                    <div
                      className="mt-5 space-y-3"
                      role="group"
                      aria-label="Antwortmöglichkeiten"
                    >
                      {currentQuestion.options.map((option) => {
                        const isSelected = selectedOptionId === option.id;
                        const isRightOption =
                          option.id === currentQuestion.correctOptionId;

                        let bubbleClasses =
                          "border-[#111111]/10 bg-[#E2E7E9]/65 text-[#111111] hover:border-[#FE7D21] hover:bg-[#FFFFFF]";

                        if (hasAnswered) {
                          if (isRightOption) {
                            bubbleClasses =
                              "border-[#FE7D21] bg-[#FE7D21]/12 text-[#111111]";
                          } else if (isSelected && !isRightOption) {
                            bubbleClasses =
                              "border-[#111111] bg-[#111111] text-[#ECF0F1]";
                          } else {
                            bubbleClasses =
                              "border-[#111111]/8 bg-[#ECF0F1]/60 text-[#757575]";
                          }
                        }

                        return (
                          <button
                            key={option.id}
                            type="button"
                            disabled={hasAnswered}
                            onClick={() => handleSelectOption(option.id)}
                            className={`flex w-full min-w-0 items-start justify-between gap-3 rounded-[18px] border-[1.5px] p-4 text-left text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] disabled:cursor-default ${bubbleClasses}`}
                          >
                            <span className="leading-relaxed">
                              {option.label}
                            </span>
                            {hasAnswered && isRightOption ? (
                              <CheckCircle2
                                className="mt-0.5 h-5 w-5 shrink-0 text-[#FE7D21]"
                                aria-hidden="true"
                              />
                            ) : null}
                            {hasAnswered && isSelected && !isRightOption ? (
                              <XCircle
                                className="mt-0.5 h-5 w-5 shrink-0 text-[#FE7D21]"
                                aria-hidden="true"
                              />
                            ) : null}
                          </button>
                        );
                      })}
                    </div>

                    {/* German Explanation Feedback Bubble */}
                    <AnimatePresence>
                      {hasAnswered ? (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: 8 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                          role="status"
                          aria-live="polite"
                          className="mt-5 rounded-[18px] border-[1.5px] border-[#FE7D21] bg-[#ECF0F1] p-4"
                        >
                          <p className="text-xs font-bold uppercase tracking-wider text-[#FE7D21]">
                            {isCorrect
                              ? "Richtig beantwortet!"
                              : "Knapp daneben — so ist es richtig:"}
                          </p>
                          <p className="mt-1.5 text-sm leading-relaxed text-[#111111]/85">
                            {currentQuestion.explanation}
                          </p>
                          <div className="mt-4 flex justify-end">
                            <button
                              type="button"
                              onClick={handleNext}
                              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#ECF0F1] transition-colors hover:bg-[#FE7D21] hover:text-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
                            >
                              <span>
                                {currentIndex < QUIZ_QUESTIONS.length - 1
                                  ? "Nächste Frage"
                                  : "Ergebnis anzeigen"}
                              </span>
                              <ArrowRight
                                className="h-4 w-4"
                                aria-hidden="true"
                              />
                            </button>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key="quiz-completed"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 12 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                    className="relative py-4"
                  >
                    {score === QUIZ_QUESTIONS.length ? (
                      <BrandConfettiBurst />
                    ) : null}
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#FE7D21] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#111111]">
                      <Award className="h-4 w-4" aria-hidden="true" />
                      {resultMeta.badge}
                    </div>
                    <h3 className="mt-4 font-display text-3xl uppercase leading-tight text-[#111111] sm:text-4xl">
                      {resultMeta.headline}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#757575] sm:text-base">
                      {resultMeta.copy}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E2E7E9] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#ECF0F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
                      >
                        <RotateCcw className="h-4 w-4" aria-hidden="true" />
                        Nochmal testen
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: High-Contrast #111111 / #FE7D21 Live Score Panel */}
          <aside
            aria-label="Quiz-Ergebnis und Probestunde"
            className="flex min-w-0 flex-col justify-between rounded-[24px] bg-[#111111] p-6 text-[#ECF0F1] shadow-xl sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#757575]">
                  {isFinished ? "Dein Ergebnis" : "Live-Score"}
                </p>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#FE7D21] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#111111]">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  {isFinished ? resultMeta.badge : "3 Fragen"}
                </span>
              </div>

              <div className="mt-5 rounded-[18px] bg-[#ECF0F1]/6 p-5 ring-1 ring-[#ECF0F1]/12">
                <p className="text-xs font-bold uppercase tracking-wider text-[#ECF0F1]/65">
                  Trefferquote
                </p>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display text-6xl uppercase leading-none text-[#FE7D21] tabular-nums sm:text-7xl">
                    {score}
                  </span>
                  <span className="font-display text-2xl uppercase text-[#ECF0F1]/60 tabular-nums">
                    / {QUIZ_QUESTIONS.length} richtig
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#ECF0F1]/70">
                  {isFinished
                    ? "Lust auf mehr? Komm unverbindlich in eine Theorie-Probestunde in Leipzig-Engelsdorf (Engelsdorfer Str. 263)."
                    : "Beantworte alle 3 Fragen für deine persönliche Einschätzung und Tipps zur Prüfungsvorbereitung."}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3">
              <button
                type="button"
                onClick={() => openOverlay()}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#FE7D21] px-6 py-4 text-center text-sm font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#E56910] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
              >
                <span>Kostenlose Probestunde sichern</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleRestart}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#ECF0F1]/18 bg-transparent px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#ECF0F1] transition-colors hover:border-[#FE7D21] hover:text-[#FE7D21] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Quiz neu starten
              </button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
