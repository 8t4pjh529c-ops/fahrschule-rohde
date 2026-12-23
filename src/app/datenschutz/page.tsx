import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { BRANCHES, SCHOOL_INFO } from "@/data/driving-school";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Datenschutzhinweise gemäß DSGVO für die Website der Fahrschule Rohde, Edewecht.",
};

export default function DatenschutzPage() {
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
            DATENSCHUTZ
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#757575]">
            Informationen zur Verarbeitung personenbezogener Daten gemäß DSGVO.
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
              <p className="font-bold">Hinweis zum Anmeldeformular</p>
              <p className="mt-1 text-[#757575]">
                Diese Seite beschreibt die Datenverarbeitung auf der Website von{" "}
                {SCHOOL_INFO.name}. Das interaktive Anmeldeformular verarbeitet Eingaben
                ausschließlich lokal im Browser und übermittelt keine personenbezogenen
                Daten an externe Server.
              </p>
            </div>
          </div>

          <div className="space-y-8 rounded-[24px] bg-[#FFFFFF] p-6 shadow-xs sm:p-8">
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                1. VERANTWORTLICHE STELLE
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:
              </p>
              <address className="mt-3 not-italic text-sm leading-relaxed text-[#111111]">
                <strong>{SCHOOL_INFO.legalName}</strong>
                <br />
                {BRANCHES[0].street}, {BRANCHES[0].postalCode} {BRANCHES[0].city}
                <br />
                Telefon: {SCHOOL_INFO.phone}
                <br />
                E-Mail: {SCHOOL_INFO.email}
                <br />
                USt-IdNr.: {SCHOOL_INFO.vatId}
              </address>
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                2. BEREITSTELLUNG DER WEBSITE &amp; SERVER-LOGFILES
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Beim Aufruf einer produktiven Website werden technisch notwendige
                Verbindungsdaten (z. B. Browsertyp, Betriebssystem, Uhrzeit des Abrufs
                und gekürzte IP-Adresse) kurzfristig zur Gewährleistung von Stabilität
                und Sicherheit verarbeitet (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                3. ONLINE-VORANMELDUNG &amp; KOSTENRECHNER
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Angaben aus dem Kostenrechner und der unverbindlichen Voranmeldung (Name,
                Kontaktdaten, Wunsch-Standort, Führerscheinklasse) würden im realen
                Betrieb ausschließlich zur Bearbeitung deiner Anfrage und zur
                vorvertraglichen Beratung gemäß Art. 6 Abs. 1 lit. b DSGVO genutzt. In
                dieser Version werden Formulardaten nicht dauerhaft gespeichert. Die
                Beträge im Kostenrechner sind unverbindliche Beispiel-Richtwerte.
              </p>
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                4. SCHRIFTARTEN &amp; COOKIES
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Die verwendeten Schriftarten (Anton und Plus Jakarta Sans) werden über
                das integrierte Self-Hosting von Next.js geladen, sodass beim
                Seitenaufruf keine direkte Verbindung zu Google-Servern aufgebaut wird.
                Es kommen keine Werbe- oder Tracking-Cookies zum Einsatz.
              </p>
            </section>

            <section className="border-t border-black/10 pt-6">
              <h2 className="font-[family-name:var(--font-display)] text-2xl uppercase leading-[0.95] tracking-[-0.02em] text-[#111111]">
                5. DEINE RECHTE NACH DSGVO
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#757575]">
                Du hast jederzeit das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung
                (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung
                (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO) sowie Widerspruch
                gegen die Verarbeitung (Art. 21 DSGVO). Zudem besteht ein Beschwerderecht
                bei der zuständigen Datenschutz-Aufsichtsbehörde (Die Landesbeauftragte
                für den Datenschutz Niedersachsen).
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
