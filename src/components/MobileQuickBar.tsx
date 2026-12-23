"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { SCHOOL_INFO } from "@/data/driving-school";
import { useContactOverlay } from "@/components/OverlayProvider";

export function MobileQuickBar() {
  const { isOpen, openOverlay } = useContactOverlay();
  const [hasScrolledPastHero, setHasScrolledPastHero] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolledPastHero(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const footerEl = document.querySelector("footer");
    let observer: IntersectionObserver | null = null;
    if (footerEl) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsFooterVisible(Boolean(entry?.isIntersecting));
        },
        { threshold: 0.08 },
      );
      observer.observe(footerEl);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = hasScrolledPastHero && !isFooterVisible && !isOpen;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="region"
          aria-label="Schnellkontakt"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(0.85rem,env(safe-area-inset-bottom))] md:hidden"
        >
          <div className="pointer-events-auto mx-auto flex max-w-sm items-center gap-2 rounded-full border border-[#111111]/12 bg-[#ECF0F1]/94 p-1.5 shadow-lg backdrop-blur-md">
            <a
              href={SCHOOL_INFO.phoneHref}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#111111] shadow-xs transition-colors active:bg-[#E2E7E9]"
            >
              <Phone className="h-4 w-4 text-[#FE7D21]" aria-hidden="true" />
              Anrufen
            </a>
            <button
              type="button"
              onClick={() => openOverlay()}
              className="inline-flex min-h-[44px] flex-[1.35] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111111] py-2 pl-4 pr-2 text-xs font-bold text-[#FFFFFF] transition-colors active:bg-[#FE7D21]"
            >
              <span>Jetzt starten</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FE7D21] text-[#111111]"
              >
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </span>
            </button>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
