import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { BRANCHES, SCHOOL_INFO } from "@/data/driving-school";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Impressum und gesetzliche Pflichtangaben der Fahrschule Rohde, Inhaber Frank Wichmann, Edewecht.",
};

export default function ImpressumPage() {
  return (
    <div className="bg-[#ECF0F1] pb-20 pt-28 text-[#111111] sm:pt-32">
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#111111] shadow-xs transition-colors hover:bg-[#111111] hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zurück zur Startseite</span>
          </Link>

          <h1 className="mt-6 font-[family-name:var(--font-display)] text-5xl uppercase leading-[0.88] tracking-[-0.02em] text-[#111111] sm:text-7xl">
            IMPRESSUM
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#757575]">
            Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG) für {SCHOOL_INFO.name}.
          </p>
        </div>
      </section>

      <section className="mt-10 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl space-y-8">
          <div
            role="note"
            className="flex items-start gap-3.5 rounded-[20px] border-l-4 border-[#FE7D21] bg-[#FFFFFF] p-5 shadow-xs"
          >
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#FE7D21]"
              aria-hidden="true"
            />
            <div className="text-sm leading-relaxed text-[#111111]">
              <p className="font-bold">Hinweis: Website-Konzept</p>
              <p className="mt-1 text-[#757575]">
                Diese Website ist ein Gestaltungsentwurf. Alle Preis-, Kurs- und
                Terminangaben sind unverbindliche Beispiel-Richtwerte — verbindliche
                Auskünfte erteilt Fahrschule Rohde unter {SCHOOL_INFO.phone}. Bitte prüfe
                die Pflichtangaben vor der Veröffentlichung.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-[24px] bg-[#FFFFFF] p-6 shadow-xs sm:p-7">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                BETREIBER &amp; HAUPTSITZ
              </h2>
              <div className="mt-4 space-y-1 text-sm leading-relaxed text-[#111111]/85">
                <p className="font-bold text-[#111111]">{SCHOOL_INFO.legalName}</p>
                <p>{BRANCHES[0].street}</p>
                <p>
                  {BRANCHES[0].postalCode} {BRANCHES[0].city}
                </p>
                <p className="pt-2">
                  <span className="text-[#757575]">Inhaber: </span>
                  Frank Wichmann (Inhaber &amp; Ausbildungsfahrlehrer)
                </p>
              </div>
            </article>

            <article className="rounded-[24px] bg-[#FFFFFF] p-6 shadow-xs sm:p-7">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                KONTAKT
              </h2>
              <dl className="mt-4 space-y-2.5 text-sm text-[#111111]/85">
                <div>
                  <dt className="text-xs font-semibold text-[#757575]">Telefon</dt>
                  <dd className="font-bold tabular-nums text-[#111111]">
                    {SCHOOL_INFO.phone}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#757575]">E-Mail</dt>
                  <dd className="font-bold text-[#111111]">{SCHOOL_INFO.email}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#757575]">
                    Weitere Standorte
                  </dt>
                  <dd>
                    {BRANCHES[1].shortName}: {BRANCHES[1].street},{" "}
                    {BRANCHES[1].postalCode} {BRANCHES[1].city}
                    <br />
                    {BRANCHES[2].shortName}: {BRANCHES[2].street},{" "}
                    {BRANCHES[2].postalCode} {BRANCHES[2].city}
                  </dd>
                </div>
              </dl>
            </article>
          </div>

          <div className="space-y-8 rounded-[24px] bg-[#FFFFFF] p-6 shadow-xs sm:p-8">
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                UMSATZSTEUER
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz:{" "}
                <strong className="text-[#111111]">{SCHOOL_INFO.vatId}</strong>. Website:{" "}
                {SCHOOL_INFO.website}.
              </p>
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                ZUSTÄNDIGE AUFSICHTSBEHÖRDE (FAHRLG)
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Die Fahrschulerlaubnis richtet sich nach dem Fahrlehrergesetz (FahrlG).
                Die zuständige Aufsichtsbehörde erfährst du auf Anfrage unter{" "}
                {SCHOOL_INFO.phone}.
              </p>
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                VERBRAUCHERSTREITBEILEGUNG
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor
                einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                HAFTUNG FÜR INHALTE &amp; URHEBERRECHT
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Die Inhalte dieser Website wurden mit Sorgfalt erstellt. Alle Preis-,
                Kurs- und Terminangaben dienen ausschließlich der Veranschaulichung
                (unverbindliche Beispiel-Richtwerte) und stellen kein rechtlich bindendes
                Angebot dar.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
