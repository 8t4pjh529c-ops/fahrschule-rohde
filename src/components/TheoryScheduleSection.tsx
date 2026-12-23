"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Flame,
  MapPin,
  User,
  Users,
} from "lucide-react";
import {
  BRANCHES,
  THEORY_SCHEDULE,
  type Branch,
  type BranchId,
} from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";
import { LiveOpenBadge } from "@/components/LiveOpenBadge";

type BranchFilter = "alle" | BranchId;
type TopicFilter = "alle" | "grundstoff" | "motorrad";

const BRANCH_BY_ID = new Map<BranchId, Branch>(
  BRANCHES.map((branch) => [branch.id, branch]),
);

const BRANCH_TABS: { id: BranchFilter; label: string }[] = [
  { id: "alle", label: "Alle Standorte" },
  { id: "friedrichsfehn", label: "Friedrichsfehn" },
  { id: "edewecht", label: "Edewecht" },
  { id: "eversten", label: "Oldenburg-Eversten" },
];

const TOPIC_TABS: { id: TopicFilter; label: string }[] = [
  { id: "alle", label: "Alle" },
  { id: "grundstoff", label: "Grundstoff" },
  { id: "motorrad", label: "Zusatzstoff" },
];

export function TheoryScheduleSection() {
  const prefersReducedMotion = useReducedMotion();
  const { openOverlay } = useContactOverlay();
  const [branchFilter, setBranchFilter] = useState<BranchFilter>("alle");
  const [topicFilter, setTopicFilter] = useState<TopicFilter>("alle");

  const filteredSessions = THEORY_SCHEDULE.filter((session) => {
    const matchesBranch =
      branchFilter === "alle" || session.branchId === branchFilter;
    const matchesTopic =
      topicFilter === "alle"
        ? true
        : topicFilter === "motorrad"
          ? Boolean(session.isMotorcycleExtra)
          : !session.isMotorcycleExtra;
    return matchesBranch && matchesTopic;
  });

  return (
    <section
      id="theorieplan"
      aria-label="Theoriezeiten und wöchentlicher Theorieplan"
      className="section-lazy bg-[#ECF0F1] py-20 text-[#111111] sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Two26 Editorial Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FE7D21]">
                THEORIEZEITEN
              </p>
              <LiveOpenBadge />
            </div>
            <h2 className="mt-3 font-display text-[clamp(2.75rem,8.5vw,6rem)] uppercase leading-[0.88] tracking-tight text-[#111111]">
              <span className="block">ABENDS THEORIE.</span>
              <span className="block text-[#FE7D21]">OHNE EINSCHLAFEN.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#757575] sm:text-base">
              Friedrichsfehn: <strong className="text-[#111111]">Mo &amp; Mi</strong> ·
              Edewecht &amp; Oldenburg-Eversten:{" "}
              <strong className="text-[#111111]">Di &amp; Do</strong> — Theorie jeweils{" "}
              <strong className="text-[#111111] tabular-nums">19:00 – 20:30 Uhr</strong>,
              Anmeldung &amp; Service vorab{" "}
              <strong className="text-[#111111] tabular-nums">17:00 – 19:00 Uhr</strong>.
            </p>
          </div>

          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.16em] text-[#757575] tabular-nums">
            <strong className="text-[#111111]">{filteredSessions.length}</strong>{" "}
            {filteredSessions.length === 1 ? "Termin" : "Termine"} angezeigt
          </p>
        </div>

        {/* Filter Bar */}
        <div className="mt-10 flex flex-col gap-4 rounded-[20px] bg-[#FFFFFF] p-4 shadow-[0_8px_28px_rgba(17,17,17,0.04)] ring-1 ring-[#111111]/8 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          {/* Branch Switcher with sliding layoutId */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#757575]">
              Standort:
            </span>
            <div
              role="tablist"
              aria-label="Standort auswählen"
              className="inline-flex max-w-full flex-wrap gap-1 rounded-full bg-[#E2E7E9] p-1"
            >
              {BRANCH_TABS.map((tab) => {
                const isActive = branchFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setBranchFilter(tab.id)}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] sm:text-xs ${
                      isActive
                        ? "text-[#111111]"
                        : "text-[#111111]/70 hover:text-[#111111]"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="two26-branch-pill"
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

          {/* Topic Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold uppercase tracking-wider text-[#757575]">
              Thema:
            </span>
            <div
              role="tablist"
              aria-label="Theorie-Thema filtern"
              className="inline-flex flex-wrap gap-1.5"
            >
              {TOPIC_TABS.map((tab) => {
                const isActive = topicFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setTopicFilter(tab.id)}
                    className={`rounded-full border-[1.5px] px-3.5 py-1.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] ${
                      isActive
                        ? "border-[#111111] bg-[#111111] text-[#ECF0F1]"
                        : "border-[#111111]/12 bg-[#ECF0F1] text-[#111111]/75 hover:border-[#111111]/40 hover:text-[#111111]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Crisp #FFFFFF Schedule Cards */}
        <div
          aria-live="polite"
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
        >
          {filteredSessions.map((session) => {
            const branch = BRANCH_BY_ID.get(session.branchId);
            const isScarce = session.availableSeats <= 3;

            return (
              <article
                key={session.id}
                className="flex min-w-0 flex-col justify-between rounded-[20px] bg-[#FFFFFF] p-5 shadow-[0_8px_28px_rgba(17,17,17,0.04)] ring-1 ring-[#111111]/8 sm:p-6"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#111111] font-display text-base uppercase tracking-wider text-[#FE7D21]">
                        {session.dayShort}
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-lg uppercase leading-none text-[#111111]">
                          {session.day}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-[#757575] tabular-nums">
                          <Clock
                            className="h-3.5 w-3.5 shrink-0 text-[#FE7D21]"
                            aria-hidden="true"
                          />
                          {session.startTime} – {session.endTime} Uhr
                        </p>
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold tabular-nums ${
                        isScarce
                          ? "bg-[#FE7D21]/15 text-[#111111] ring-1 ring-[#FE7D21]"
                          : "bg-[#E2E7E9] text-[#111111]"
                      }`}
                    >
                      <Users
                        className={`h-3.5 w-3.5 ${
                          isScarce ? "text-[#FE7D21]" : "text-[#757575]"
                        }`}
                        aria-hidden="true"
                      />
                      {isScarce
                        ? `Nur noch ${session.availableSeats} Plätze`
                        : `${session.availableSeats} / ${session.totalSeats} frei`}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#ECF0F1] px-2.5 py-0.5 text-xs font-bold text-[#111111]">
                        {session.lessonNumber}
                      </span>
                      {session.isMotorcycleExtra ? (
                        <span className="rounded-full bg-[#FE7D21] px-2.5 py-0.5 text-xs font-bold text-[#111111]">
                          Zusatzstoff Motorrad
                        </span>
                      ) : null}
                      <span className="text-xs font-medium text-[#757575] tabular-nums">
                        Service ab 17:00 – 19:00 Uhr
                      </span>
                    </div>
                    <h3 className="mt-3 font-sans text-base font-bold leading-snug text-[#111111] sm:text-lg">
                      {session.topic}
                    </h3>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#111111]/10 pt-4 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#111111]">
                    <MapPin
                      className="h-3.5 w-3.5 shrink-0 text-[#FE7D21]"
                      aria-hidden="true"
                    />
                    {branch ? branch.shortName : session.branchId}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#757575]">
                    <User
                      className="h-3.5 w-3.5 shrink-0 text-[#757575]"
                      aria-hidden="true"
                    />
                    {session.instructorName}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Compact #111111 ASF & Beratungs-Callout Card */}
        <div className="mt-8 rounded-[24px] bg-[#111111] p-6 text-[#ECF0F1] shadow-xl sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FE7D21]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FE7D21]">
              <Flame className="h-3.5 w-3.5" aria-hidden="true" />
              ASF &amp; Beratung
            </span>
            <h3 className="mt-3 font-display text-2xl uppercase tracking-wide text-[#ECF0F1] sm:text-3xl">
              ASF-Seminare &amp; persönliche Beratung
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#ECF0F1]/75 sm:text-base">
              Aufbauseminare für Fahranfänger (ASF) und FES leiten Frank Wichmann
              und Nils Becker. Termine und Fragen direkt telefonisch unter{" "}
              <strong className="text-[#ECF0F1] tabular-nums">04486 / 8334</strong>{" "}
              oder zu den Service-Zeiten von 17:00 – 19:00 Uhr vor Ort.
            </p>
          </div>

          <div className="mt-6 shrink-0 lg:mt-0">
            <button
              type="button"
              onClick={() => openOverlay()}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FE7D21] px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#111111] transition-colors hover:bg-[#E56910] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FE7D21] sm:w-auto"
            >
              <span>Beratung anfragen</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
