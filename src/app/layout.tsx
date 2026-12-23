import type { Metadata } from "next";
import { Anton, Plus_Jakarta_Sans } from "next/font/google";
import { MotionProvider } from "@/components/MotionProvider";
import { OverlayProvider } from "@/components/OverlayProvider";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LocalBusinessJsonLd } from "@/components/LocalBusinessJsonLd";
import { MobileQuickBar } from "@/components/MobileQuickBar";
import "./globals.css";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fahrschule-rohde.de"),
  title: {
    default:
      "Fahrschule Rohde — Deine Fahrschule in Friedrichsfehn, Edewecht & Oldenburg",
    template: "%s | Fahrschule Rohde",
  },
  description:
    "Fahrschule Rohde (Inhaber Frank Wichmann) in Friedrichsfehn, Edewecht & Oldenburg-Eversten: Führerschein Klasse B, B197, BF17, Motorrad A/A2/A1/B196/AM, Anhänger BE/B96, Klasse T und ASF-Seminare.",
  keywords: [
    "Fahrschule Edewecht",
    "Fahrschule Rohde",
    "Führerschein B197 Ammerland",
    "Fahrschule Friedrichsfehn",
    "Motorradführerschein Oldenburg",
    "Fahrschule Oldenburg-Eversten",
    "Fahrschule Rohde Edewecht",
  ],
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "Fahrschule Rohde",
    title:
      "Fahrschule Rohde — Deine Fahrschule in Friedrichsfehn, Edewecht & Oldenburg",
    description:
      "Familiäre Fahrschule im Ammerland & Oldenburg — drei Standorte, ein Team.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${anton.variable} ${plusJakartaSans.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-[#ECF0F1] font-sans text-[#111111] antialiased selection:bg-[#FE7D21] selection:text-[#FFFFFF]">
        <LocalBusinessJsonLd />
        <MotionProvider>
          <OverlayProvider>
            <ScrollProgressBar />
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[95] focus:rounded-full focus:bg-[#111111] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
            >
              Zum Hauptinhalt springen
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <MobileQuickBar />
          </OverlayProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
