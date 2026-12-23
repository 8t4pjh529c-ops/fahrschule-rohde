"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { BRANCHES, SCHOOL_INFO } from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";
import { ArrowWipeBadge } from "@/components/MotionPrimitives";

const FOOTER_NAV_LINKS = [
  { label: "Klassen", href: "/#klassen" },
  { label: "Ablauf", href: "/#ablauf" },
  { label: "Kostenrechner", href: "/#kostenrechner" },
  { label: "Theorieplan", href: "/#theorieplan" },
  { label: "FAQ", href: "/#faq" },
] as const;

export function Footer() {
  const { openOverlay } = useContactOverlay();

  return (
    <footer className="relative flex min-h-[85vh] flex-col justify-between overflow-hidden bg-[#FE7D21] text-[#111111]">
      {/* Subtle Sweeping Looping SVG Line Texture (Zero Photos) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g
          fill="none"
          stroke="rgba(17, 17, 17, 0.08)"
          strokeWidth="2.5"
          strokeLinecap="round"
        >
          <path d="M-120 140 C 260 -40, 560 440, 960 220 C 1220 80, 1380 260, 1580 120" />
          <path d="M-80 420 C 280 240, 480 760, 920 480 C 1200 300, 1340 540, 1560 410" />
          <path d="M-100 700 C 320 520, 620 920, 1060 660 C 1280 530, 1400 720, 1580 620" />
          <path d="M180 -80 C 420 260, 120 620, 540 940" />
          <path d="M880 -60 C 1120 280, 740 560, 1180 940" />
        </g>
      </svg>

      {/* Top Editorial Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left CTA & Direct Contact Column */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#FFFFFF] sm:text-4xl lg:text-5xl">
              Okay, genug Website.
            </h2>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => openOverlay()}
                className="group inline-flex h-14 cursor-pointer items-center gap-3.5 rounded-full bg-[#111111] py-2 pl-7 pr-2 text-base font-semibold text-[#FFFFFF] shadow-md transition-colors hover:bg-[#1E1E1E] focus-visible:outline-[#111111]"
              >
                <span>Jetzt starten</span>
                <ArrowWipeBadge size="lg" />
              </button>
            </div>

            <div className="mt-8 flex flex-col gap-3 text-base font-bold text-[#111111]">
              <a
                href={SCHOOL_INFO.phoneHref}
                className="inline-flex w-fit items-center gap-2.5 transition-opacity hover:opacity-75 focus-visible:outline-[#111111]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">{SCHOOL_INFO.phone}</span>
              </a>
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="inline-flex w-fit items-center gap-2.5 transition-opacity hover:opacity-75 focus-visible:outline-[#111111]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{SCHOOL_INFO.email}</span>
              </a>
            </div>
          </div>

          {/* Right Columns: Navigation, 3 Branches, Legal */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-12 lg:col-span-7">
            {/* Navigation */}
            <div className="sm:col-span-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#111111]/65">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-bold text-[#111111]">
                {FOOTER_NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[#FFFFFF] focus-visible:outline-[#111111]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 text-xs font-bold uppercase tracking-widest text-[#111111]/65">
                Rechtliches
              </h3>
              <ul className="mt-3 space-y-2 text-sm font-bold text-[#111111]">
                <li>
                  <Link
                    href="/impressum"
                    className="transition-colors hover:text-[#FFFFFF] focus-visible:outline-[#111111]"
                  >
                    Impressum
                  </Link>
                </li>
                <li>
                  <Link
                    href="/datenschutz"
                    className="transition-colors hover:text-[#FFFFFF] focus-visible:outline-[#111111]"
                  >
                    Datenschutz
                  </Link>
                </li>
              </ul>
            </div>

            {/* Single Location: Leipzig-Engelsdorf */}
            <div className="sm:col-span-9">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#111111]/65">
                Standort &amp; Öffnungszeiten
              </h3>
              <div className="mt-4">
                {BRANCHES.map((branch) => (
                  <div
                    key={branch.id}
                    className="rounded-2xl bg-[#111111]/[0.07] p-5 text-xs text-[#111111] sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-base font-extrabold text-[#111111]">
                          {branch.name}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-[#111111]/85">
                          {branch.street}, {branch.postalCode} {branch.city}
                        </p>
                      </div>
                      <a
                        href={branch.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-4 py-2 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#111111]"
                      >
                        Route planen
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                    <dl className="mt-4 grid grid-cols-1 gap-3 border-t border-[#111111]/15 pt-4 sm:grid-cols-3">
                      {branch.openingHours.map((slot) => (
                        <div key={slot.label} className="flex flex-col justify-between gap-1">
                          <dt className="text-[11px] font-semibold leading-snug text-[#111111]/70">
                            {slot.label}
                          </dt>
                          <dd className="text-sm font-extrabold tabular-nums text-[#111111]">
                            {slot.hours}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Edge-to-Edge Unstretched Editorial Wordmark */}
      <div className="relative z-10 mt-14 w-full px-4 pb-20 sm:px-6 md:pb-4 lg:mt-20 lg:px-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#111111]/15 pt-4 text-xs font-semibold text-[#111111]/80 sm:text-sm">
            <p>© 2026 Fahrschule Stefan Rohde · Leipzig-Engelsdorf</p>
            <p className="tabular-nums text-[#111111]/75">
              Engelsdorfer Str. 263 · 04319 Leipzig
            </p>
          </div>

          <svg
            viewBox="0 0 1160 158"
            preserveAspectRatio="xMidYMax meet"
            className="block w-full select-none text-[#ECF0F1]"
            role="img"
            aria-label="FAHRSCHULE ROHDE"
          >
            <text
              x="580"
              y="146"
              textAnchor="middle"
              fill="currentColor"
              fontFamily="var(--font-display), Impact, sans-serif"
              fontSize="168"
              letterSpacing="1"
            >
              FAHRSCHULE ROHDE
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
