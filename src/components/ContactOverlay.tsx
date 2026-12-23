"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import {
  BRANCHES,
  LICENSE_CLASSES,
  SCHOOL_INFO,
  type Branch,
  type BranchId,
  type LicenseClass,
} from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";

type WizardStep = 1 | 2 | 3;
type CourseFormat = "regulaer" | "kompakt";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  startMonth: string;
  privacyAccepted: boolean;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CLASS_BY_ID = new Map<string, LicenseClass>(
  LICENSE_CLASSES.map((item) => [item.id, item]),
);

const BRANCH_BY_ID = new Map<BranchId, Branch>(
  BRANCHES.map((branch) => [branch.id, branch]),
);

const START_MONTH_OPTIONS = [
  "Sofort / Nächstmöglich",
  "Nächster Monat",
  "In 2 Monaten",
  "Nächste Schulferien",
  "Flexibel nach Beratung",
] as const;

const INITIAL_FORM: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  startMonth: START_MONTH_OPTIONS[0],
  privacyAccepted: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function generateBookingReference(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `ROHDE-2026-${digits}`;
}

function RohdeWordmarkWhite() {
  return (
    <svg
      viewBox="0 0 184 36"
      className="h-7 w-auto text-[#FFFFFF] sm:h-8"
      role="img"
      aria-label="ROHDE"
    >
      <text
        x="0"
        y="30"
        fill="currentColor"
        fontFamily="var(--font-display), Impact, sans-serif"
        fontSize="36"
        letterSpacing="1.2"
      >
        ROHDE
      </text>
    </svg>
  );
}

export function ContactOverlay() {
  const { isOpen, preselectedClassId, closeOverlay } = useContactOverlay();
  const prefersReducedMotion = useReducedMotion();
  const baseId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [step, setStep] = useState<WizardStep>(1);
  const [selectedClassId, setSelectedClassId] = useState<string>("klasse-b197");
  const [selectedBranchId, setSelectedBranchId] =
    useState<BranchId>("friedrichsfehn");
  const [courseFormat, setCourseFormat] = useState<CourseFormat>("regulaer");
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && preselectedClassId && CLASS_BY_ID.has(preselectedClassId)) {
      setSelectedClassId(preselectedClassId);
      setStep(1);
      setBookingRef(null);
    }
  }, [isOpen, preselectedClassId]);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeOverlay();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, closeOverlay]);

  const selectedClass = CLASS_BY_ID.get(selectedClassId) ?? LICENSE_CLASSES[0];
  const selectedBranch = BRANCH_BY_ID.get(selectedBranchId) ?? BRANCHES[0];

  function updateField<K extends keyof FormState>(
    field: K,
    value: FormState[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validateStepTwo(): boolean {
    const nextErrors: FieldErrors = {};

    if (!form.firstName.trim()) {
      nextErrors.firstName = "Bitte gib deinen Vornamen ein.";
    }
    if (!form.lastName.trim()) {
      nextErrors.lastName = "Bitte gib deinen Nachnamen ein.";
    }
    if (!form.email.trim() || !EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Bitte gib eine gültige E-Mail-Adresse ein.";
    }
    if (form.phone.trim().replace(/\D/g, "").length < 6) {
      nextErrors.phone = "Bitte gib eine gültige Telefonnummer ein.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleNextFromStepTwo() {
    if (validateStepTwo()) {
      setStep(3);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.privacyAccepted) {
      setErrors({
        privacyAccepted:
          "Bitte bestätige den Datenschutzhinweis, um fortzufahren.",
      });
      return;
    }
    setErrors({});
    setBookingRef(generateBookingReference());
  }

  function handleReset() {
    setForm(INITIAL_FORM);
    setErrors({});
    setStep(1);
    setBookingRef(null);
  }

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${baseId}-title`}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[90] overflow-y-auto bg-[#FE7D21] text-[#ECF0F1]"
        >
          <div className="mx-auto flex min-h-full max-w-7xl flex-col px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/"
                onClick={closeOverlay}
                aria-label="Fahrschule Rohde Startseite"
                className="inline-flex items-center rounded-full focus-visible:outline-[#111111]"
              >
                <RohdeWordmarkWhite />
              </Link>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeOverlay}
                aria-label="Dialog schließen"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FFFFFF] px-5 text-sm font-semibold text-[#111111] shadow-sm transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] focus-visible:outline-[#111111]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Schließen</span>
              </button>
            </div>

            {/* Two-Column Editorial Content */}
            <div className="my-auto grid grid-cols-1 items-start gap-10 py-8 lg:grid-cols-12 lg:gap-12 lg:py-12">
              {/* Left Column: Giant Display Headline + Real Contact Details */}
              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <h2
                    id={`${baseId}-title`}
                    className="font-[family-name:var(--font-display)] text-[clamp(3.25rem,8vw,6.25rem)] uppercase leading-[1.12] tracking-[-0.02em] text-[#ECF0F1]"
                  >
                    BEREIT FÜR
                    <br />
                    DEINEN
                    <br />
                    FÜHRERSCHEIN?
                  </h2>
                  <p className="mt-5 text-lg font-medium text-[#111111]/85 sm:text-xl">
                    oder einfach kurz Hallo sagen!
                  </p>
                </div>

                <div className="mt-8 space-y-5 border-t border-[#111111]/15 pt-6 text-[#111111]">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                    <a
                      href={SCHOOL_INFO.phoneHref}
                      className="inline-flex items-center gap-2.5 text-base font-bold text-[#111111] transition-opacity hover:opacity-75 focus-visible:outline-[#111111]"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#FFFFFF]">
                        <Phone className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="tabular-nums">{SCHOOL_INFO.phone}</span>
                    </a>

                    <a
                      href={`mailto:${SCHOOL_INFO.email}`}
                      className="inline-flex items-center gap-2.5 text-base font-bold text-[#111111] transition-opacity hover:opacity-75 focus-visible:outline-[#111111]"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#111111] text-[#FFFFFF]">
                        <Mail className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{SCHOOL_INFO.email}</span>
                    </a>
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-3">
                    {BRANCHES.map((branch) => (
                      <div
                        key={branch.id}
                        className="rounded-2xl bg-[#111111]/10 p-3.5 text-xs text-[#111111]"
                      >
                        <p className="flex items-center gap-1.5 font-bold">
                          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{branch.shortName}</span>
                        </p>
                        <p className="mt-1 text-[#111111]/80">
                          {branch.street}, {branch.postalCode} {branch.city}
                        </p>
                        <p className="mt-1 font-semibold text-[#111111]/90">
                          {branch.openingHours[0]?.label.split("·")[0]?.trim()} ·{" "}
                          {branch.openingHours[0]?.hours}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Clean #FFFFFF 3-Step Online-Voranmeldung Card */}
              <div className="lg:col-span-6">
                <div className="rounded-[24px] bg-[#FFFFFF] p-6 text-[#111111] shadow-[0_24px_60px_rgba(17,17,17,0.18)] sm:p-8">
                  {bookingRef ? (
                    <div className="space-y-6 py-2">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FE7D21]/15 text-[#FE7D21]">
                        <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      </div>

                      <div>
                        <p className="text-xs font-bold uppercase tracking-widest text-[#FE7D21]">
                          Voranmeldung erstellt
                        </p>
                        <h3 className="mt-1 font-[family-name:var(--font-display)] text-3xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111] sm:text-4xl">
                          WILLKOMMEN BEI ROHDE!
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#757575]">
                          Danke, {form.firstName}! Deine unverbindliche Anfrage für{" "}
                          <strong className="text-[#111111]">
                            Klasse {selectedClass.code} ({selectedClass.name})
                          </strong>{" "}
                          am Standort{" "}
                          <strong className="text-[#111111]">
                            {selectedBranch.shortName}
                          </strong>{" "}
                          ist bereit.
                        </p>
                      </div>

                      <div className="rounded-2xl bg-[#ECF0F1] p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#757575]">
                          Deine Referenznummer
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-display)] text-2xl tracking-wide text-[#111111] tabular-nums">
                          {bookingRef}
                        </p>
                        <p className="mt-2 text-xs text-[#757575]">
                          Hinweis: Lokale Demo-Bestätigung — für verbindliche Termine ruf
                          uns gern direkt unter {SCHOOL_INFO.phone} an.
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={closeOverlay}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#111111] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FE7D21]"
                        >
                          <span>Zurück zur Website</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleReset}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-[#ECF0F1] px-5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#E2E7E9]"
                        >
                          <RotateCcw className="h-4 w-4" aria-hidden="true" />
                          <span>Neue Anfrage</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-center justify-between gap-4 border-b border-black/10 pb-4">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-widest text-[#FE7D21]">
                            Online-Voranmeldung
                          </p>
                          <h3 className="mt-0.5 text-lg font-extrabold tracking-tight text-[#111111]">
                            In 3 Schritten unverbindlich starten
                          </h3>
                        </div>
                        <span className="rounded-full bg-[#ECF0F1] px-3 py-1 text-xs font-bold tabular-nums text-[#111111]">
                          Schritt {step} / 3
                        </span>
                      </div>

                      {/* Step Indicator Pills */}
                      <div
                        className="mt-4 grid grid-cols-3 gap-2"
                        aria-label="Fortschritt"
                      >
                        {(
                          [
                            { id: 1, label: "1. Kurs" },
                            { id: 2, label: "2. Daten" },
                            { id: 3, label: "3. Senden" },
                          ] as const
                        ).map((item) => {
                          const isCurrent = step === item.id;
                          const isCompleted = step > item.id;
                          return (
                            <div
                              key={item.id}
                              className={`flex items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                                isCurrent
                                  ? "bg-[#111111] text-[#FFFFFF]"
                                  : isCompleted
                                    ? "bg-[#FE7D21]/15 text-[#FE7D21]"
                                    : "bg-[#ECF0F1] text-[#757575]"
                              }`}
                            >
                              {isCompleted ? (
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : null}
                              <span>{item.label}</span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Step 1: Class + Branch + Format */}
                      {step === 1 ? (
                        <div className="mt-6 space-y-5">
                          <div>
                            <label
                              htmlFor={`${baseId}-class`}
                              className="block text-xs font-bold uppercase tracking-wider text-[#757575]"
                            >
                              Führerscheinklasse
                            </label>
                            <select
                              id={`${baseId}-class`}
                              value={selectedClassId}
                              onChange={(event) =>
                                setSelectedClassId(event.target.value)
                              }
                              className="mt-2 h-12 w-full rounded-xl border border-black/15 bg-[#ECF0F1]/60 px-4 text-sm font-semibold text-[#111111] transition-colors hover:border-black/30 focus:border-[#FE7D21] focus:bg-[#FFFFFF]"
                            >
                              {LICENSE_CLASSES.map((item) => (
                                <option key={item.id} value={item.id}>
                                  Klasse {item.code} — {item.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#757575]">
                              Wunsch-Standort
                            </p>
                            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                              {BRANCHES.map((branch) => {
                                const active = selectedBranchId === branch.id;
                                return (
                                  <button
                                    key={branch.id}
                                    type="button"
                                    onClick={() => setSelectedBranchId(branch.id)}
                                    aria-pressed={active}
                                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-colors ${
                                      active
                                        ? "border-[#111111] bg-[#111111] text-[#FFFFFF]"
                                        : "border-black/10 bg-[#ECF0F1]/60 text-[#111111] hover:border-[#FE7D21]"
                                    }`}
                                  >
                                    <span className="block">{branch.shortName}</span>
                                    <span
                                      className={`mt-0.5 block text-[11px] font-medium ${
                                        active ? "text-[#ECF0F1]/75" : "text-[#757575]"
                                      }`}
                                    >
                                      {branch.openingHours[0]?.label.split("·")[0]?.trim()}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#757575]">
                              Ausbildungsformat
                            </p>
                            <div className="mt-2 grid grid-cols-2 gap-2">
                              {(
                                [
                                  {
                                    id: "regulaer",
                                    title: "Regulär",
                                    sub: "Flexibel neben Schule & Beruf",
                                  },
                                  {
                                    id: "kompakt",
                                    title: "Kompakt / Ferien",
                                    sub: "Zügig durch Theorie & Praxis",
                                  },
                                ] as const
                              ).map((option) => {
                                const active = courseFormat === option.id;
                                return (
                                  <button
                                    key={option.id}
                                    type="button"
                                    onClick={() => setCourseFormat(option.id)}
                                    aria-pressed={active}
                                    className={`rounded-xl border px-3.5 py-3 text-left transition-colors ${
                                      active
                                        ? "border-[#FE7D21] bg-[#FE7D21]/10 text-[#111111]"
                                        : "border-black/10 bg-[#ECF0F1]/60 text-[#111111] hover:border-black/25"
                                    }`}
                                  >
                                    <span className="block text-xs font-bold">
                                      {option.title}
                                    </span>
                                    <span className="mt-0.5 block text-[11px] text-[#757575]">
                                      {option.sub}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="flex justify-end pt-2">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#111111] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FE7D21]"
                            >
                              <span>Weiter zu deinen Daten</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ) : null}

                      {/* Step 2: Personal Details */}
                      {step === 2 ? (
                        <div className="mt-6 space-y-4">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor={`${baseId}-firstName`}
                                className="block text-xs font-bold uppercase tracking-wider text-[#757575]"
                              >
                                Vorname *
                              </label>
                              <input
                                id={`${baseId}-firstName`}
                                type="text"
                                autoComplete="given-name"
                                value={form.firstName}
                                onChange={(e) =>
                                  updateField("firstName", e.target.value)
                                }
                                aria-invalid={Boolean(errors.firstName)}
                                aria-describedby={
                                  errors.firstName
                                    ? `${baseId}-firstName-err`
                                    : undefined
                                }
                                placeholder="Max"
                                className="mt-1.5 h-11 w-full rounded-xl border border-black/15 bg-[#ECF0F1]/55 px-3.5 text-sm text-[#111111] placeholder:text-[#757575]/70 focus:border-[#FE7D21] focus:bg-[#FFFFFF]"
                              />
                              {errors.firstName ? (
                                <p
                                  id={`${baseId}-firstName-err`}
                                  role="alert"
                                  className="mt-1 text-xs font-medium text-red-600"
                                >
                                  {errors.firstName}
                                </p>
                              ) : null}
                            </div>

                            <div>
                              <label
                                htmlFor={`${baseId}-lastName`}
                                className="block text-xs font-bold uppercase tracking-wider text-[#757575]"
                              >
                                Nachname *
                              </label>
                              <input
                                id={`${baseId}-lastName`}
                                type="text"
                                autoComplete="family-name"
                                value={form.lastName}
                                onChange={(e) =>
                                  updateField("lastName", e.target.value)
                                }
                                aria-invalid={Boolean(errors.lastName)}
                                aria-describedby={
                                  errors.lastName
                                    ? `${baseId}-lastName-err`
                                    : undefined
                                }
                                placeholder="Mustermann"
                                className="mt-1.5 h-11 w-full rounded-xl border border-black/15 bg-[#ECF0F1]/55 px-3.5 text-sm text-[#111111] placeholder:text-[#757575]/70 focus:border-[#FE7D21] focus:bg-[#FFFFFF]"
                              />
                              {errors.lastName ? (
                                <p
                                  id={`${baseId}-lastName-err`}
                                  role="alert"
                                  className="mt-1 text-xs font-medium text-red-600"
                                >
                                  {errors.lastName}
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                              <label
                                htmlFor={`${baseId}-email`}
                                className="block text-xs font-bold uppercase tracking-wider text-[#757575]"
                              >
                                E-Mail *
                              </label>
                              <input
                                id={`${baseId}-email`}
                                type="email"
                                autoComplete="email"
                                value={form.email}
                                onChange={(e) =>
                                  updateField("email", e.target.value)
                                }
                                aria-invalid={Boolean(errors.email)}
                                aria-describedby={
                                  errors.email ? `${baseId}-email-err` : undefined
                                }
                                placeholder="name@beispiel.de"
                                className="mt-1.5 h-11 w-full rounded-xl border border-black/15 bg-[#ECF0F1]/55 px-3.5 text-sm text-[#111111] placeholder:text-[#757575]/70 focus:border-[#FE7D21] focus:bg-[#FFFFFF]"
                              />
                              {errors.email ? (
                                <p
                                  id={`${baseId}-email-err`}
                                  role="alert"
                                  className="mt-1 text-xs font-medium text-red-600"
                                >
                                  {errors.email}
                                </p>
                              ) : null}
                            </div>

                            <div>
                              <label
                                htmlFor={`${baseId}-phone`}
                                className="block text-xs font-bold uppercase tracking-wider text-[#757575]"
                              >
                                Telefon / Mobil *
                              </label>
                              <input
                                id={`${baseId}-phone`}
                                type="tel"
                                autoComplete="tel"
                                value={form.phone}
                                onChange={(e) =>
                                  updateField("phone", e.target.value)
                                }
                                aria-invalid={Boolean(errors.phone)}
                                aria-describedby={
                                  errors.phone ? `${baseId}-phone-err` : undefined
                                }
                                placeholder="0170 1234567"
                                className="mt-1.5 h-11 w-full rounded-xl border border-black/15 bg-[#ECF0F1]/55 px-3.5 text-sm text-[#111111] placeholder:text-[#757575]/70 focus:border-[#FE7D21] focus:bg-[#FFFFFF]"
                              />
                              {errors.phone ? (
                                <p
                                  id={`${baseId}-phone-err`}
                                  role="alert"
                                  className="mt-1 text-xs font-medium text-red-600"
                                >
                                  {errors.phone}
                                </p>
                              ) : null}
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor={`${baseId}-startMonth`}
                              className="block text-xs font-bold uppercase tracking-wider text-[#757575]"
                            >
                              Wunsch-Startzeitpunkt
                            </label>
                            <select
                              id={`${baseId}-startMonth`}
                              value={form.startMonth}
                              onChange={(e) =>
                                updateField("startMonth", e.target.value)
                              }
                              className="mt-1.5 h-11 w-full rounded-xl border border-black/15 bg-[#ECF0F1]/55 px-3.5 text-sm font-medium text-[#111111] focus:border-[#FE7D21] focus:bg-[#FFFFFF]"
                            >
                              {START_MONTH_OPTIONS.map((option) => (
                                <option key={option} value={option}>
                                  {option}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-2">
                            <button
                              type="button"
                              onClick={() => setStep(1)}
                              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#ECF0F1] px-5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#E2E7E9]"
                            >
                              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                              <span>Zurück</span>
                            </button>

                            <button
                              type="button"
                              onClick={handleNextFromStepTwo}
                              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#111111] px-6 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FE7D21]"
                            >
                              <span>Zur Übersicht</span>
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ) : null}

                      {/* Step 3: Summary & Privacy Submit */}
                      {step === 3 ? (
                        <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                          <div className="rounded-2xl bg-[#ECF0F1] p-4 text-sm">
                            <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                              <div>
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                                  Klasse
                                </dt>
                                <dd className="font-bold text-[#111111]">
                                  {selectedClass.code} — {selectedClass.name}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                                  Standort &amp; Format
                                </dt>
                                <dd className="font-bold text-[#111111]">
                                  {selectedBranch.shortName} ·{" "}
                                  {courseFormat === "regulaer" ? "Regulär" : "Kompakt"}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                                  Name
                                </dt>
                                <dd className="font-medium text-[#111111]">
                                  {form.firstName} {form.lastName}
                                </dd>
                              </div>
                              <div>
                                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#757575]">
                                  Kontakt &amp; Start
                                </dt>
                                <dd className="font-medium text-[#111111]">
                                  {form.phone} · {form.startMonth}
                                </dd>
                              </div>
                            </dl>
                          </div>

                          <div>
                            <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#757575]">
                              <input
                                type="checkbox"
                                checked={form.privacyAccepted}
                                onChange={(e) =>
                                  updateField("privacyAccepted", e.target.checked)
                                }
                                aria-invalid={Boolean(errors.privacyAccepted)}
                                aria-describedby={
                                  errors.privacyAccepted
                                    ? `${baseId}-privacy-err`
                                    : undefined
                                }
                                className="mt-0.5 h-4 w-4 shrink-0 rounded border-black/25 accent-[#FE7D21]"
                              />
                              <span>
                                Ich habe die{" "}
                                <Link
                                  href="/datenschutz"
                                  onClick={closeOverlay}
                                  className="font-semibold text-[#111111] underline decoration-[#FE7D21] underline-offset-2 hover:text-[#FE7D21]"
                                >
                                  Datenschutzerklärung
                                </Link>{" "}
                                gelesen. Die Voranmeldung ist unverbindlich und kostenlos.
                              </span>
                            </label>
                            {errors.privacyAccepted ? (
                              <p
                                id={`${baseId}-privacy-err`}
                                role="alert"
                                className="mt-1.5 text-xs font-medium text-red-600"
                              >
                                {errors.privacyAccepted}
                              </p>
                            ) : null}
                          </div>

                          <div className="flex items-center justify-between gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="inline-flex h-11 items-center gap-2 rounded-full bg-[#ECF0F1] px-5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#E2E7E9]"
                            >
                              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                              <span>Zurück</span>
                            </button>

                            <button
                              type="submit"
                              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#FE7D21] px-6 text-sm font-bold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#E56910]"
                            >
                              <Send className="h-4 w-4" aria-hidden="true" />
                              <span>Unverbindlich anfragen</span>
                            </button>
                          </div>
                        </form>
                      ) : null}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
