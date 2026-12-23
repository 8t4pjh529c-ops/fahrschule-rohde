"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SCHOOL_INFO } from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";

const PILL_NAV_LINKS = [
  { id: "klassen", label: "Klassen", href: "/#klassen" },
  { id: "ablauf", label: "Ablauf", href: "/#ablauf" },
  { id: "kostenrechner", label: "Rechner", href: "/#kostenrechner" },
  { id: "theorieplan", label: "Theorie", href: "/#theorieplan" },
  { id: "faq", label: "FAQ", href: "/#faq" },
] as const;

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

function RohdeWordmarkOrange() {
  return (
    <svg
      viewBox="0 0 112 36"
      className="h-6 w-auto text-[#FE7D21] transition-transform duration-200 hover:scale-[1.03] sm:h-7"
      role="img"
      aria-label="ROHDE"
    >
      <text
        x="56"
        y="30"
        textAnchor="middle"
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

export function Navbar() {
  const { openOverlay } = useContactOverlay();
  const prefersReducedMotion = useReducedMotion();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const sectionIds = PILL_NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.05, 0.2, 0.5] },
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 320) setActiveSection(null);
    };
    window.addEventListener("scroll", handleTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopReset);
    };
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isMobileOpen]);

  const handleOpenContact = () => {
    setIsMobileOpen(false);
    openOverlay();
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
          {/* Left: Detached White Pill Links with Scroll-Spy (Desktop) */}
          <nav
            aria-label="Hauptnavigation"
            className="pointer-events-auto hidden items-center gap-1.5 lg:flex"
          >
            {PILL_NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-xs font-semibold tracking-tight shadow-sm backdrop-blur-md transition-colors ${
                    isActive
                      ? "bg-[#111111] text-[#FFFFFF]"
                      : "bg-[#FFFFFF]/95 text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]"
                  }`}
                >
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#FE7D21]"
                    />
                  ) : null}
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Left Compact Mobile Brand on < lg */}
          <div className="pointer-events-auto flex items-center lg:hidden">
            <Link
              href="/"
              aria-label="Fahrschule Stefan Rohde Startseite"
              className="inline-flex items-center rounded-full bg-[#ECF0F1]/90 px-3 py-1.5 shadow-xs backdrop-blur-md"
            >
              <RohdeWordmarkOrange />
            </Link>
          </div>

          {/* Center: Bold Custom ROHDE SVG Wordmark in #FE7D21 (Desktop) */}
          <div className="pointer-events-auto hidden lg:flex lg:items-center lg:justify-center">
            <Link
              href="/"
              aria-label="Fahrschule Stefan Rohde Startseite"
              className="inline-flex items-center rounded-full bg-[#ECF0F1]/85 px-3.5 py-1.5 backdrop-blur-md"
            >
              <RohdeWordmarkOrange />
            </Link>
          </div>

          {/* Right: Compact Availability + Black Pill CTA (Desktop) & Square Toggle (Mobile) */}
          <div className="pointer-events-auto flex items-center gap-3">
            <div className="hidden flex-col items-end rounded-full bg-[#ECF0F1]/85 px-3.5 py-1.5 leading-tight text-[#111111] backdrop-blur-md xl:flex">
              <span className="text-[11px] font-bold uppercase tracking-wider">
                Mo &amp; Mi
              </span>
              <span className="text-xs font-semibold tabular-nums text-[#111111]/80">
                17:00 – 19:00
              </span>
            </div>

            <button
              type="button"
              onClick={handleOpenContact}
              className="group hidden h-11 items-center gap-2.5 rounded-full bg-[#111111] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-colors hover:bg-[#1E1E1E] lg:inline-flex"
            >
              <span>Jetzt starten</span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </button>

            {/* Mobile Square Toggle Button with 2px solid #FE7D21 border */}
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={isMobileOpen ? "Menü schließen" : "Menü öffnen"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#FE7D21] bg-[#ECF0F1] text-[#111111] shadow-sm transition-colors hover:bg-[#FE7D21] hover:text-[#FFFFFF] lg:hidden"
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Frosted #ECF0F1 Drawer */}
      <AnimatePresence>
        {isMobileOpen ? (
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-[70] flex flex-col justify-between overflow-y-auto bg-[#ECF0F1]/95 px-5 py-5 text-[#111111] backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setIsMobileOpen(false)}
                aria-label="Fahrschule Stefan Rohde Startseite"
              >
                <RohdeWordmarkOrange />
              </Link>

              <button
                ref={closeRef}
                type="button"
                onClick={() => setIsMobileOpen(false)}
                aria-label="Menü schließen"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border-2 border-[#FE7D21] bg-[#ECF0F1] text-[#111111] transition-colors hover:bg-[#FE7D21] hover:text-[#FFFFFF]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav
              aria-label="Mobile Links"
              className="my-8 flex flex-col divide-y divide-black/10"
            >
              {PILL_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="group flex items-center justify-between py-4 font-[family-name:var(--font-display)] text-4xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111] transition-colors hover:text-[#FE7D21]"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="h-6 w-6 text-[#FE7D21] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </nav>

            <div className="space-y-4 border-t border-black/10 pt-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#757575]">
                <span>Anmeldung &amp; Service: Mo &amp; Mi 17:00 – 19:00</span>
                <a
                  href={SCHOOL_INFO.phoneHref}
                  className="font-bold tabular-nums text-[#111111]"
                >
                  {SCHOOL_INFO.phone}
                </a>
              </div>

              <button
                type="button"
                onClick={handleOpenContact}
                className="flex h-13 w-full items-center justify-between rounded-full bg-[#111111] py-2 pl-6 pr-2 text-base font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1E1E1E]"
              >
                <span>Jetzt starten</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111]"
                >
                  <ArrowUpRight className="h-5 w-5 stroke-[2.5]" />
                </span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
