import type { ReactNode } from "react";

interface PosterCard {
  id: string;
  render: () => ReactNode;
}

const POSTER_CARDS: PosterCard[] = [
  {
    id: "b197",
    render: () => (
      <div className="relative flex aspect-square w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] bg-[#FE7D21] p-6 text-[#111111] sm:w-[330px] sm:p-7">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]">
            Schaltkompetenz
          </span>
          <span className="font-sans text-xs font-extrabold uppercase tracking-widest">
            01 / PKW
          </span>
        </div>

        <div className="my-auto flex items-end justify-between gap-2">
          <p className="font-display text-7xl uppercase leading-[0.84] tracking-[-0.03em] sm:text-[6.2rem]">
            B197
          </p>
          {/* Swiss H-pattern shifter SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            fill="none"
            className="h-16 w-16 shrink-0 sm:h-20 sm:w-20"
          >
            <path
              d="M14 14 V50 M32 14 V50 M50 14 V32 H14"
              stroke="#111111"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="14" r="4.5" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
            <circle cx="32" cy="14" r="4.5" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
            <circle cx="50" cy="14" r="4.5" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
            <circle cx="14" cy="50" r="4.5" fill="#111111" />
            <circle cx="32" cy="50" r="4.5" fill="#111111" />
          </svg>
        </div>

        <div className="border-t-2 border-[#111111] pt-3 text-xs font-bold uppercase tracking-wider">
          Automatik prüfen · Schalter fahren
        </div>
      </div>
    ),
  },
  {
    id: "vorfahrt",
    render: () => (
      <div className="relative flex aspect-square w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] bg-[#111111] p-6 text-[#ECF0F1] sm:w-[330px] sm:p-7">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#FE7D21]">
            Zeichen 306
          </span>
          <span className="rounded-full border border-[#ECF0F1]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
            StVO
          </span>
        </div>

        {/* Stylized German Vorfahrt diamond sign */}
        <div className="my-auto flex items-center justify-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            fill="none"
            className="h-28 w-28 sm:h-36 sm:w-36"
          >
            <rect
              x="60"
              y="8"
              width="73"
              height="73"
              rx="10"
              transform="rotate(45 60 8)"
              fill="#ECF0F1"
              stroke="#111111"
              strokeWidth="4"
            />
            <rect
              x="60"
              y="24"
              width="51"
              height="51"
              rx="6"
              transform="rotate(45 60 24)"
              fill="#FE7D21"
            />
          </svg>
        </div>

        <div className="flex items-end justify-between">
          <p className="font-display text-4xl uppercase leading-none tracking-[-0.02em] text-[#ECF0F1] sm:text-5xl">
            VORFAHRT
          </p>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#FE7D21]">
            Klarer Kurs
          </span>
        </div>
      </div>
    ),
  },
  {
    id: "standorte",
    render: () => (
      <div className="relative flex aspect-square w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] border-2 border-[#111111] bg-[#FFFFFF] p-6 text-[#111111] sm:w-[330px] sm:p-7">
        <div className="flex items-center justify-between">
          <span className="font-display text-3xl uppercase leading-none text-[#FE7D21] sm:text-4xl">
            3 STANDORTE
          </span>
          <span className="h-3 w-3 rounded-full bg-[#111111]" />
        </div>

        {/* Minimal vector route map */}
        <svg
          aria-hidden="true"
          viewBox="0 0 260 120"
          fill="none"
          className="my-auto h-28 w-full sm:h-32"
        >
          <path
            d="M28 84 C 76 84, 86 30, 134 32 C 180 34, 184 82, 232 76"
            stroke="#111111"
            strokeWidth="3"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <circle cx="28" cy="84" r="10" fill="#FE7D21" stroke="#111111" strokeWidth="3" />
          <circle cx="134" cy="32" r="10" fill="#111111" />
          <circle cx="232" cy="76" r="10" fill="#FE7D21" stroke="#111111" strokeWidth="3" />
          <text x="14" y="110" fill="#111111" fontSize="10" fontWeight="700">
            EDEWECHT
          </text>
          <text x="86" y="16" fill="#111111" fontSize="10" fontWeight="700">
            FRIEDRICHSFEHN
          </text>
          <text x="184" y="106" fill="#111111" fontSize="10" fontWeight="700">
            EVERSTEN
          </text>
        </svg>

        <p className="text-xs font-bold uppercase tracking-wider text-[#757575]">
          Friedrichsfehn · Edewecht · Eversten
        </p>
      </div>
    ),
  },
  {
    id: "theorie-19",
    render: () => (
      <div className="relative flex aspect-square w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] bg-[#111111] p-6 text-[#FFFFFF] sm:w-[330px] sm:p-7">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#FE7D21] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
            Theorie Abends
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#FFFFFF]/65">
            90 Min
          </span>
        </div>

        <div className="my-auto">
          <p className="font-display text-7xl uppercase leading-[0.85] tracking-[-0.03em] text-[#FE7D21] sm:text-[5.8rem]">
            19:00
          </p>
          <p className="font-display text-3xl uppercase leading-none text-[#FFFFFF]/30 sm:text-4xl">
            UHR · BIS 20:30
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[#FFFFFF]/15 pt-3 text-xs font-bold uppercase tracking-wider">
          <span>Mo / Mi · Friedrichsfehn</span>
          <span className="text-[#FE7D21]">Di / Do</span>
        </div>
      </div>
    ),
  },
  {
    id: "b196",
    render: () => (
      <div className="relative flex aspect-square w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] border border-[#111111]/12 bg-[#FFFFFF] p-6 text-[#111111] sm:w-[330px] sm:p-7">
        <div className="flex items-start justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#757575]">
            125 ccm · Klasse B
          </span>
          <span className="-rotate-6 rounded-full bg-[#FE7D21] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#FFFFFF]">
            Ohne Prüfung
          </span>
        </div>

        <div className="my-auto flex items-center justify-between">
          <div>
            <p className="font-display text-7xl uppercase leading-[0.84] tracking-[-0.03em] text-[#111111] sm:text-[5.8rem]">
              B196
            </p>
            <p className="mt-2 text-xs font-bold uppercase tracking-wider text-[#FE7D21]">
              125er fahren ab 25 J.
            </p>
          </div>
          {/* Minimalist speedometer arc SVG */}
          <svg
            aria-hidden="true"
            viewBox="0 0 64 64"
            fill="none"
            className="h-16 w-16 shrink-0"
          >
            <path
              d="M12 46 A 24 24 0 1 1 52 46"
              stroke="#E2E7E9"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M12 46 A 24 24 0 0 1 46 16"
              stroke="#FE7D21"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <line
              x1="32"
              y1="36"
              x2="45"
              y2="21"
              stroke="#111111"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <circle cx="32" cy="36" r="4" fill="#111111" />
          </svg>
        </div>

        <p className="border-t border-[#111111]/10 pt-3 text-xs font-semibold text-[#757575]">
          4 × 90 Min. Theorie + Praxis · Bescheinigung
        </p>
      </div>
    ),
  },
  {
    id: "asf",
    render: () => (
      <div className="relative flex aspect-square w-[260px] shrink-0 flex-col justify-between overflow-hidden rounded-[24px] bg-[#FE7D21] p-6 text-[#FFFFFF] sm:w-[330px] sm:p-7">
        {/* Swiss grid lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 grid grid-cols-3 border-[#FFFFFF]/20"
        >
          <div className="border-r border-[#FFFFFF]/20" />
          <div className="border-r border-[#FFFFFF]/20" />
          <div />
        </div>

        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-[#111111] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#FFFFFF]">
            § 35 FeV
          </span>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#111111]">
            Seminar
          </span>
        </div>

        <div className="relative z-10 my-auto">
          <p className="font-display text-7xl uppercase leading-[0.84] tracking-[-0.03em] text-[#FFFFFF] sm:text-[6rem]">
            ASF
          </p>
          <p className="mt-2 font-sans text-sm font-extrabold uppercase tracking-wide text-[#111111]">
            Aufbauseminar Probezeit
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-[#111111]/25 pt-3 text-xs font-bold uppercase tracking-wider text-[#111111]">
          <span>4 × 135 Min.</span>
          <span>+ 30 Min. Fahrt</span>
        </div>
      </div>
    ),
  },
];

export function Two26GraphicMarquee() {
  return (
    <section
      aria-label="Fahrschule Rohde Highlights"
      className="two26-marquee-group relative overflow-x-clip bg-[#ECF0F1] py-10 sm:py-16"
    >
      <div className="two26-marquee-track gap-4 px-2 sm:gap-6">
        {/* First set */}
        <div className="flex shrink-0 items-stretch gap-4 sm:gap-6">
          {POSTER_CARDS.map((card) => (
            <div key={card.id}>{card.render()}</div>
          ))}
        </div>

        {/* Duplicated set for seamless infinite loop */}
        <div
          aria-hidden="true"
          className="flex shrink-0 items-stretch gap-4 sm:gap-6"
        >
          {POSTER_CARDS.map((card) => (
            <div key={`${card.id}-dup`}>{card.render()}</div>
          ))}
        </div>
      </div>
    </section>
  );
}
