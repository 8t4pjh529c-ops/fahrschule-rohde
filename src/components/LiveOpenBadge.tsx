"use client";

import { useEffect, useState } from "react";

interface LiveStatus {
  isOpenNow: boolean;
  label: string;
  detail: string;
}

function computeRohdeStatus(now: Date): LiveStatus {
  // Convert to Europe/Berlin local weekday & minutes safely
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  const mins = hour * 60 + minute;

  const isServiceWindow = mins >= 17 * 60 && mins < 19 * 60;
  const isTheoryWindow = mins >= 19 * 60 && mins < 20 * 60 + 30;
  const isActiveEvening = isServiceWindow || isTheoryWindow;

  if (weekday === "Mon" || weekday === "Wed") {
    if (isServiceWindow) {
      return {
        isOpenNow: true,
        label: "Jetzt geöffnet",
        detail: "Friedrichsfehn · Service bis 19:00",
      };
    }
    if (isTheoryWindow) {
      return {
        isOpenNow: true,
        label: "Theorie läuft",
        detail: "Friedrichsfehn · bis 20:30 Uhr",
      };
    }
    if (mins < 17 * 60) {
      return {
        isOpenNow: false,
        label: "Heute ab 17:00",
        detail: "Friedrichsfehn · Service & Theorie",
      };
    }
    return {
      isOpenNow: false,
      label: "Morgen ab 17:00",
      detail: "Edewecht & Oldenburg-Eversten",
    };
  }

  if (weekday === "Tue" || weekday === "Thu") {
    if (isServiceWindow) {
      return {
        isOpenNow: true,
        label: "Jetzt geöffnet",
        detail: "Edewecht & Eversten · bis 19:00",
      };
    }
    if (isTheoryWindow) {
      return {
        isOpenNow: true,
        label: "Theorie läuft",
        detail: "Edewecht & Eversten · bis 20:30",
      };
    }
    if (mins < 17 * 60) {
      return {
        isOpenNow: false,
        label: "Heute ab 17:00",
        detail: "Edewecht & Oldenburg-Eversten",
      };
    }
    return {
      isOpenNow: false,
      label: weekday === "Tue" ? "Morgen ab 17:00" : "Montag ab 17:00",
      detail: "Friedrichsfehn · Service & Theorie",
    };
  }

  return {
    isOpenNow: isActiveEvening && false,
    label: "Montag ab 17:00",
    detail: "Friedrichsfehn · Service & Theorie",
  };
}

export function LiveOpenBadge() {
  const [status, setStatus] = useState<LiveStatus | null>(null);

  useEffect(() => {
    setStatus(computeRohdeStatus(new Date()));
    const interval = window.setInterval(() => {
      setStatus(computeRohdeStatus(new Date()));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const label = status ? status.label : "Mo–Do · 17:00 – 19:00";
  const detail = status
    ? status.detail
    : "Friedrichsfehn, Edewecht & Eversten";
  const isOpenNow = status?.isOpenNow ?? false;

  return (
    <div className="inline-flex items-center gap-2.5 rounded-full border border-[#111111]/10 bg-[#FFFFFF] px-4 py-2 text-xs shadow-xs">
      <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
        {isOpenNow ? (
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
        ) : null}
        <span
          className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
            isOpenNow ? "bg-emerald-500" : "bg-[#FE7D21]"
          }`}
        />
      </span>
      <span className="font-bold text-[#111111]">{label}</span>
      <span className="hidden text-[#757575] sm:inline" aria-hidden="true">
        ·
      </span>
      <span className="hidden font-medium text-[#757575] sm:inline">
        {detail}
      </span>
    </div>
  );
}
