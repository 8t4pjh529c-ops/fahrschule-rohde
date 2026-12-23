"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import { SCHOOL_INFO } from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";

export function MobileQuickBar() {
  const { isOpen, openOverlay } = useContactOverlay();

  if (isOpen) return null;

  return (
    <div
      role="region"
      aria-label="Schnellkontakt"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] md:hidden"
    >
      <div className="pointer-events-auto mx-auto flex max-w-sm items-center gap-2 rounded-full border border-[#111111]/12 bg-[#ECF0F1]/92 p-1.5 shadow-lg backdrop-blur-md">
        <a
          href={SCHOOL_INFO.phoneHref}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold text-[#111111] shadow-xs transition-colors active:bg-[#E2E7E9]"
        >
          <Phone className="h-3.5 w-3.5 text-[#FE7D21]" aria-hidden="true" />
          Anrufen
        </a>
        <button
          type="button"
          onClick={() => openOverlay()}
          className="inline-flex flex-[1.35] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] py-2 pl-4 pr-2 text-xs font-bold text-[#FFFFFF] transition-colors active:bg-[#FE7D21]"
        >
          <span>Jetzt starten</span>
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111]"
          >
            <ArrowUpRight className="h-3.5 w-3.5 stroke-[2.5]" />
          </span>
        </button>
      </div>
    </div>
  );
}
