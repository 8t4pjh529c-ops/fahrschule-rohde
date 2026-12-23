export type BranchId = "engelsdorf";

export type LicenseCategoryId = "pkw" | "motorrad" | "anhaenger" | "seminare";

export interface OpeningHour {
  label: string;
  hours: string;
}

export interface Branch {
  id: BranchId;
  name: string;
  shortName: string;
  street: string;
  postalCode: string;
  city: string;
  district: string;
  phone: string;
  email: string;
  openingHours: OpeningHour[];
  transitHint: string;
  mapsUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface LicenseCategory {
  id: LicenseCategoryId;
  label: string;
  description: string;
}

export interface ExamFees {
  theory: number;
  practical: number;
  tuevTotal: number;
}

export interface LicenseClass {
  id: string;
  code: string;
  name: string;
  category: LicenseCategoryId;
  minAge: number;
  baseFee: number;
  lessonPrice: number;
  specialLessonPrice: number;
  theoryUnits: number;
  specialLessonsRequired: number;
  examFees: ExamFees;
  durationHint: string;
  highlights: string[];
  badge?: string;
  description: string;
}

export interface TheorySession {
  id: string;
  branchId: BranchId;
  day: string;
  dayShort: string;
  startTime: string;
  endTime: string;
  lessonNumber: string;
  topic: string;
  isMotorcycleExtra?: boolean;
  instructorName: string;
  totalSeats: number;
  availableSeats: number;
}

export interface FleetVehicle {
  id: string;
  name: string;
  brand: string;
  category: "pkw" | "motorrad" | "anhaenger";
  transmission: "Schaltung" | "Automatik" | "Elektro" | "6-Gang";
  licenseClasses: string[];
  power: string;
  image: string;
  imageAlt: string;
  features: string[];
  description: string;
}

export interface Instructor {
  id: string;
  name: string;
  role: string;
  branchIds: BranchId[];
  specialties: string[];
  experienceYears: number;
  quote: string;
  initials: string;
}

export interface Testimonial {
  id: string;
  author: string;
  licenseClass: string;
  branchId: BranchId;
  rating: 4 | 5;
  date: string;
  text: string;
}

export interface FaqItem {
  id: string;
  category: "b197" | "kosten" | "ablauf" | "pruefung" | "seminare" | "b196";
  question: string;
  answer: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export const PKW_LESSON_PRICE = 75;

export const PRICE_DISCLAIMER =
  "Unverbindliche Beispiel-Richtwerte (PKW-Übungsstunde: 75 € / 45 Min.) — verbindliche Gesamtpreise direkt bei Fahrschule Stefan Rohde (0173 / 3701144) erfragen.";

export const SCHOOL_INFO = {
  name: "Fahrschule Stefan Rohde",
  shortName: "Fahrschule Rohde",
  legalName: "Fahrschule Stefan Rohde, Inhaber Stefan Rohde",
  owner: "Stefan Rohde",
  claim: "Leipzig-Engelsdorf",
  city: "Leipzig",
  street: "Engelsdorfer Str. 263",
  postalCode: "04319",
  phone: "0173 / 3701144",
  phoneHref: "tel:+491733701144",
  email: "info@fsr-leipzig.de",
  website: "fsr-leipzig.de",
  branchesCount: 1,
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Klassen", href: "/#klassen" },
  { label: "Kostenrechner", href: "/#kostenrechner" },
  { label: "Theorieplan", href: "/#theorieplan" },
  { label: "Über mich", href: "/#team" },
  { label: "FAQ", href: "/#faq" },
];

export const BRANCHES: Branch[] = [
  {
    id: "engelsdorf",
    name: "Fahrschule Stefan Rohde — Leipzig-Engelsdorf",
    shortName: "Leipzig-Engelsdorf",
    street: "Engelsdorfer Str. 263",
    postalCode: "04319",
    city: "Leipzig",
    district: "Leipzig-Engelsdorf",
    phone: "0173 / 3701144",
    email: "info@fsr-leipzig.de",
    openingHours: [
      { label: "Mo & Mi · Anmeldung & Service", hours: "17:00 – 19:00 Uhr" },
      { label: "Mo & Mi · Theorieunterricht", hours: "18:30 – 20:00 Uhr" },
      { label: "Telefonisch nach Vereinbarung", hours: "0173 / 3701144" },
    ],
    transitHint: "Zentral in Leipzig-Engelsdorf (Engelsdorfer Str. 263)",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Fahrschule+Stefan+Rohde+Engelsdorfer+Str.+263+04319+Leipzig",
    coordinates: { lat: 51.3413, lng: 12.4638 },
  },
];

export const LICENSE_CATEGORIES: LicenseCategory[] = [
  {
    id: "pkw",
    label: "PKW",
    description:
      "Klasse B, B197 (Automatik lernen, Schalter fahren), Begleitetes Fahren ab 17 und B78 — 75 € / 45 Min. pro Übungsstunde.",
  },
  {
    id: "motorrad",
    label: "Motorrad & Roller",
    description:
      "Von AM (Roller) über A1/A2 bis zur offenen Klasse A — plus B196-Erweiterung.",
  },
  {
    id: "anhaenger",
    label: "Anhänger",
    description:
      "BE und B96 für Wohnwagen, Pferde- und Transportanhänger.",
  },
  {
    id: "seminare",
    label: "Seminare & Extras",
    description:
      "ASF-Aufbauseminar und Auffrischungsfahrten für Wiedereinsteiger.",
  },
];

const STD_EXAM: ExamFees = { theory: 25, practical: 130, tuevTotal: 154 };
const MOTO_EXAM: ExamFees = { theory: 25, practical: 150, tuevTotal: 170 };

export const LICENSE_CLASSES: LicenseClass[] = [
  {
    id: "klasse-b",
    code: "B",
    name: "PKW Schaltung",
    category: "pkw",
    minAge: 18,
    baseFee: 350,
    lessonPrice: 75,
    specialLessonPrice: 85,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "ca. 8 – 12 Wochen",
    highlights: [
      "75 € / 45 Min. (= 1 Übungsstunde)",
      "12 Pflicht-Sonderfahrten (Überland, Autobahn, Nacht)",
      "Persönliche 1:1-Betreuung durch Stefan Rohde in Leipzig-Engelsdorf",
    ],
    description:
      "Der klassische Autoführerschein bis 3,5 t zulässiger Gesamtmasse auf Schaltgetriebe.",
  },
  {
    id: "klasse-b197",
    code: "B197",
    name: "Automatik lernen, Schalter fahren",
    category: "pkw",
    minAge: 18,
    baseFee: 350,
    lessonPrice: 75,
    specialLessonPrice: 85,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "ca. 8 – 10 Wochen",
    badge: "Beliebt",
    highlights: [
      "75 € / 45 Min. (= 1 Übungsstunde)",
      "Mind. 10 Schaltstunden + 15 Min. Testfahrt",
      "Praktische Prüfung entspannt auf Automatik — danach alles fahren",
    ],
    description:
      "Entspannte Prüfung im Automatikfahrzeug — und danach legal sowohl Schaltwagen als auch Automatik fahren.",
  },
  {
    id: "klasse-bf17",
    code: "BF17",
    name: "Begleitetes Fahren ab 17",
    category: "pkw",
    minAge: 17,
    baseFee: 350,
    lessonPrice: 75,
    specialLessonPrice: 85,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "Start ab 16,5 Jahren",
    highlights: [
      "75 € / 45 Min. (= 1 Übungsstunde)",
      "Mit B oder B197 kombinierbar",
      "Ein Jahr wertvolle Fahrpraxis in Begleitung sammeln",
    ],
    description:
      "Starte bereits mit 16,5 Jahren in die Ausbildung und fahre ab dem 17. Geburtstag mit eingetragenen Begleitpersonen.",
  },
  {
    id: "klasse-b-automatik",
    code: "B78",
    name: "B Automatik",
    category: "pkw",
    minAge: 18,
    baseFee: 350,
    lessonPrice: 75,
    specialLessonPrice: 85,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "ca. 7 – 10 Wochen",
    highlights: [
      "75 € / 45 Min. (= 1 Übungsstunde)",
      "Voller Fokus auf den Verkehr ohne Kuppeln",
      "Später per B197-Modul erweiterbar",
    ],
    description:
      "Ideal für alle, die bewusst ausschließlich Automatikfahrzeuge fahren möchten.",
  },
  {
    id: "klasse-a",
    code: "A",
    name: "Motorrad Offen",
    category: "motorrad",
    minAge: 24,
    baseFee: 350,
    lessonPrice: 75,
    specialLessonPrice: 85,
    theoryUnits: 16,
    specialLessonsRequired: 12,
    examFees: MOTO_EXAM,
    durationHint: "ca. 6 – 10 Wochen",
    highlights: [
      "Direkteinstieg ab 24 Jahren oder Aufstieg nach 2 Jahren A2",
      "Persönliche Begleitung mit klarer Funkverbindung",
      "Individuelle 1:1-Ausbildung durch Stefan Rohde",
    ],
    description:
      "Unbegrenzte Leistung für alle Krafträder ohne Leistungs- oder Hubraumlimit.",
  },
  {
    id: "klasse-a2",
    code: "A2",
    name: "Motorrad bis 35 kW",
    category: "motorrad",
    minAge: 18,
    baseFee: 350,
    lessonPrice: 75,
    specialLessonPrice: 85,
    theoryUnits: 16,
    specialLessonsRequired: 12,
    examFees: MOTO_EXAM,
    durationHint: "ca. 6 – 10 Wochen",
    highlights: [
      "Motorräder bis 35 kW (48 PS) Motorleistung",
      "Aufstieg von A1 ohne neue Theorieprüfung möglich",
      "Schutzkleidung nach Absprache",
    ],
    description:
      "Die beliebte Mittelklasse für den sicheren Einstieg ab 18 Jahren.",
  },
  {
    id: "klasse-a1",
    code: "A1",
    name: "Leichtkraftrad 125 ccm",
    category: "motorrad",
    minAge: 16,
    baseFee: 350,
    lessonPrice: 70,
    specialLessonPrice: 80,
    theoryUnits: 16,
    specialLessonsRequired: 12,
    examFees: MOTO_EXAM,
    durationHint: "ca. 6 – 9 Wochen",
    highlights: [
      "Leichtkrafträder bis 125 ccm und 11 kW (15 PS)",
      "Einstieg bereits ab 16 Jahren",
      "Verkürzter Aufstieg auf A2 nach zwei Jahren",
    ],
    description:
      "Unabhängige Mobilität ab 16 Jahren — in Leipzig-Engelsdorf und rund um Leipzig.",
  },
  {
    id: "klasse-b196",
    code: "B196",
    name: "125er-Erweiterung ohne Prüfung",
    category: "motorrad",
    minAge: 25,
    baseFee: 290,
    lessonPrice: 70,
    specialLessonPrice: 70,
    theoryUnits: 4,
    specialLessonsRequired: 0,
    examFees: { theory: 0, practical: 0, tuevTotal: 0 },
    durationHint: "4 × 90 Min. Theorie + Praxis",
    badge: "Ohne Prüfung",
    highlights: [
      "Ab 25 Jahren und mind. 5 Jahren Klasse B",
      "4 × 90 Min. Theorie + Praxisstunden",
      "Keine Prüfung — Teilnahmebescheinigung genügt",
    ],
    description:
      "Mit Klasse B ein 125er-Motorrad fahren: die Erweiterung B196 kommt ohne theoretische und praktische Prüfung aus.",
  },
  {
    id: "klasse-am",
    code: "AM",
    name: "Roller bis 45 km/h",
    category: "motorrad",
    minAge: 15,
    baseFee: 250,
    lessonPrice: 65,
    specialLessonPrice: 65,
    theoryUnits: 14,
    specialLessonsRequired: 0,
    examFees: { theory: 25, practical: 100, tuevTotal: 120 },
    durationHint: "ca. 4 – 6 Wochen",
    highlights: [
      "Kleinkrafträder bis 50 ccm / 4 kW und 45 km/h",
      "Keine gesetzlichen Pflicht-Sonderfahrten erforderlich",
      "Ideal für den Schulweg ab 15 Jahren",
    ],
    description:
      "Der kompakte Einstieg auf zwei Rädern bereits ab 15 Jahren.",
  },
  {
    id: "klasse-be",
    code: "BE",
    name: "PKW mit schwerem Anhänger",
    category: "anhaenger",
    minAge: 18,
    baseFee: 200,
    lessonPrice: 75,
    specialLessonPrice: 85,
    theoryUnits: 0,
    specialLessonsRequired: 5,
    examFees: { theory: 0, practical: 130, tuevTotal: 130 },
    durationHint: "ca. 2 – 3 Wochen",
    highlights: [
      "Anhänger bis 3.500 kg zulässiger Gesamtmasse",
      "Keine Theorieprüfung notwendig (Vorbesitz Klasse B)",
      "Praxisnahes Rückwärts-Rangieren & An-/Abkuppeln",
    ],
    description:
      "Für Pferdeanhänger, große Wohnwagen und gewerbliche Transportanhänger.",
  },
  {
    id: "klasse-b96",
    code: "B96",
    name: "Anhänger-Erweiterung bis 4,25 t",
    category: "anhaenger",
    minAge: 18,
    baseFee: 390,
    lessonPrice: 0,
    specialLessonPrice: 0,
    theoryUnits: 3,
    specialLessonsRequired: 0,
    examFees: { theory: 0, practical: 0, tuevTotal: 0 },
    durationHint: "1 Kompakttag (7 Std.)",
    highlights: [
      "Gespann-Gesamtmasse bis 4.250 kg — ohne Prüfung",
      "Theorie, Übungsplatz und Straßenfahrt an einem Tag",
      "Teilnahmebescheinigung direkt am selben Tag",
    ],
    description:
      "Die eintägige Fahrerschulung ohne Prüfung — ideal für Familien-Wohnwagen und Pferdeanhänger.",
  },
  {
    id: "seminar-asf",
    code: "ASF",
    name: "Aufbauseminar für Fahranfänger",
    category: "seminare",
    minAge: 18,
    baseFee: 400,
    lessonPrice: 0,
    specialLessonPrice: 0,
    theoryUnits: 4,
    specialLessonsRequired: 0,
    examFees: { theory: 0, practical: 0, tuevTotal: 0 },
    durationHint: "4 × 135 Min. + 30 Min. Beobachtungsfahrt",
    badge: "§ 35 FeV",
    highlights: [
      "Aufbauseminar nach § 35 FeV (Fahranfänger in der Probezeit)",
      "4 × 135 Min. Gruppensitzungen",
      "30 Min. Beobachtungsfahrt",
    ],
    description:
      "Aufbauseminar für Fahranfänger in der Probezeit — Termine und Anmeldung direkt bei Stefan Rohde anfragen.",
  },
  {
    id: "seminar-auffrischung",
    code: "AUF",
    name: "Auffrischungsfahrten",
    category: "seminare",
    minAge: 18,
    baseFee: 0,
    lessonPrice: 75,
    specialLessonPrice: 75,
    theoryUnits: 0,
    specialLessonsRequired: 0,
    examFees: { theory: 0, practical: 0, tuevTotal: 0 },
    durationHint: "Nach Absprache",
    highlights: [
      "75 € / 45 Min. (= 1 Übungsstunde)",
      "Für Wiedereinsteiger oder nach längerer Fahrpause",
      "Individueller Termin direkt mit Stefan Rohde",
    ],
    description:
      "Lange nicht gefahren oder unsicher im Leipziger Stadtverkehr? Wir bauen deine Routine ruhig und ohne Druck wieder auf.",
  },
];

export const THEORY_SCHEDULE: TheorySession[] = [
  {
    id: "eng-mo-1",
    branchId: "engelsdorf",
    day: "Montag",
    dayShort: "Mo",
    startTime: "18:30",
    endTime: "20:00",
    lessonNumber: "Lektion 1",
    topic: "Persönliche Voraussetzungen & Risikofaktor Mensch",
    instructorName: "Stefan Rohde",
    totalSeats: 14,
    availableSeats: 6,
  },
  {
    id: "eng-mi-2",
    branchId: "engelsdorf",
    day: "Mittwoch",
    dayShort: "Mi",
    startTime: "18:30",
    endTime: "20:00",
    lessonNumber: "Lektion 7",
    topic: "Vorfahrt, Verkehrsregelungen & Kreuzungssituationen",
    instructorName: "Stefan Rohde",
    totalSeats: 14,
    availableSeats: 4,
  },
  {
    id: "eng-mo-3",
    branchId: "engelsdorf",
    day: "Montag",
    dayShort: "Mo",
    startTime: "18:30",
    endTime: "20:00",
    lessonNumber: "Lektion 4",
    topic: "Straßenverkehrssystem, Bahnübergänge & Nutzung der Fahrbahn",
    instructorName: "Stefan Rohde",
    totalSeats: 14,
    availableSeats: 5,
  },
  {
    id: "eng-mi-4",
    branchId: "engelsdorf",
    day: "Mittwoch",
    dayShort: "Mi",
    startTime: "18:30",
    endTime: "20:00",
    lessonNumber: "Zusatzstoff A",
    topic: "Motorrad-Spezifika: Bremsphysik, Kurventechnik & Schutzkleidung",
    isMotorcycleExtra: true,
    instructorName: "Stefan Rohde",
    totalSeats: 12,
    availableSeats: 5,
  },
];

export const FLEET: FleetVehicle[] = [
  {
    id: "pkw-schaltung",
    name: "Ausbildungs-PKW mit Schaltung",
    brand: "Fahrschulfahrzeug",
    category: "pkw",
    transmission: "Schaltung",
    licenseClasses: ["B", "B197", "BF17"],
    power: "Je nach Fahrzeug",
    image: "/images/fleet-pkw.jpg",
    imageAlt: "Ausbildungs-PKW mit Schaltung der Fahrschule Stefan Rohde",
    features: [
      "Schaltwagen für Klasse B und B197-Schaltstunden",
      "Doppelte Pedalerie für sicheres Eingreifen",
      "Beispielhafte Ausstattung — aktuelle Fahrzeuge vor Ort erfragen",
    ],
    description:
      "Übersichtlich und ideal für ruhige Straßen in Leipzig-Engelsdorf ebenso wie den Stadtverkehr in Leipzig.",
  },
  {
    id: "pkw-automatik",
    name: "Ausbildungs-PKW mit Automatik",
    brand: "Fahrschulfahrzeug",
    category: "pkw",
    transmission: "Automatik",
    licenseClasses: ["B197", "B78", "BF17"],
    power: "Je nach Fahrzeug",
    image: "/images/fleet-pkw.jpg",
    imageAlt: "Automatik-Fahrschulwagen für B197 und B78 bei Fahrschule Stefan Rohde",
    features: [
      "Stufenloses Anfahren ohne Abwürgen",
      "Prüfung für B197 und B78 auf Automatik",
      "Beispielhafte Ausstattung — aktuelle Fahrzeuge vor Ort erfragen",
    ],
    description:
      "Ideal für die B197-Prüfung: volle Konzentration auf den Verkehr statt auf die Kupplung.",
  },
  {
    id: "motorrad-schulung",
    name: "Schulungsmotorrad A / A2 / A1",
    brand: "Fahrschulmotorrad",
    category: "motorrad",
    transmission: "6-Gang",
    licenseClasses: ["A", "A2", "A1", "B196"],
    power: "Je nach Klasse",
    image: "/images/fleet-moto.jpg",
    imageAlt: "Fahrschulmotorrad der Fahrschule Stefan Rohde",
    features: [
      "Passende Maschinen für A1, A2 und A",
      "Begleitung mit klarer Funkverbindung",
      "Beispielhafte Ausstattung — aktuelle Fahrzeuge vor Ort erfragen",
    ],
    description:
      "Agile Schulungsmaschinen für Grundfahraufgaben und Überlandstrecken rund um Leipzig.",
  },
  {
    id: "gespann-anhaenger",
    name: "Zugfahrzeug mit Ausbildungsanhänger",
    brand: "Fahrschulgespann",
    category: "anhaenger",
    transmission: "Schaltung",
    licenseClasses: ["BE", "B96"],
    power: "Je nach Fahrzeug",
    image: "/images/fleet-pkw.jpg",
    imageAlt: "Fahrschul-Gespann für BE und B96 bei Fahrschule Stefan Rohde",
    features: [
      "Anhänger-Rangieren & An-/Abkuppeln",
      "Gut einsehbare Zusatzspiegel",
      "Beispielhafte Ausstattung — aktuelle Fahrzeuge vor Ort erfragen",
    ],
    description:
      "Ruhiges Zugfahrzeug mit Ausbildungsanhänger — Rückwärts-Rangieren sitzt nach wenigen Übungen.",
  },
];

export const INSTRUCTORS: Instructor[] = [
  {
    id: "stefan-rohde",
    name: "Stefan Rohde",
    role: "Inhaber & Fahrlehrer — Persönliche 1:1-Betreuung",
    branchIds: ["engelsdorf"],
    specialties: [
      "PKW B / B197 / BF17",
      "Motorrad A / A2 / A1 / B196",
      "Anhänger BE / B96",
      "1:1 von Anfang bis Prüfung",
    ],
    experienceYears: 0,
    quote:
      "Bei mir gibt es keinen ständigen Fahrlehrer-Wechsel: Ich begleite dich persönlich von der ersten Theoriestunde bis zur bestandenen Prüfung in Leipzig-Engelsdorf.",
    initials: "SR",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    author: "Lukas M.",
    licenseClass: "B197",
    branchId: "engelsdorf",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Mit B197 direkt im ersten Anlauf bestanden. Die Schaltstunden waren super strukturiert und Stefan blieb selbst im Leipziger Feierabendverkehr komplett entspannt.",
  },
  {
    id: "rev-2",
    author: "Sophie K.",
    licenseClass: "Klasse B",
    branchId: "engelsdorf",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Theorie in Engelsdorf montags und mittwochs passte perfekt neben der Schule. Ein fester Fahrlehrer von Anfang bis Ende macht einfach den Unterschied.",
  },
  {
    id: "rev-3",
    author: "Jonas W.",
    licenseClass: "Klasse A",
    branchId: "engelsdorf",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Klare Tipps über Funk, ruhige Auswertung nach jeder Einheit und top Vorbereitung auf die Grundfahraufgaben rund um Leipzig-Engelsdorf.",
  },
  {
    id: "rev-4",
    author: "Miriam S.",
    licenseClass: "BF17",
    branchId: "engelsdorf",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Stefan hat mir die Nervosität vor der Prüfungsfahrt komplett genommen. Anmeldung, Terminabsprachen und Praxis liefen total unkompliziert.",
  },
  {
    id: "rev-5",
    author: "Daniel H.",
    licenseClass: "BE",
    branchId: "engelsdorf",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "In wenigen Wochen den BE-Schein für unseren Wohnwagen gemacht. Die Rangier-Tipps nutze ich heute auf jedem Campingplatz.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-b197-unterschied",
    category: "b197",
    question:
      "Was genau ist der Vorteil von B197 gegenüber der klassischen Klasse B?",
    answer:
      "Bei B197 absolvierst du mindestens 10 Schaltstunden und zeigst in einer 15-minütigen Testfahrt, dass du sicher schaltest. Die praktische Prüfung fährst du anschließend entspannt auf einem Automatikfahrzeug — darfst danach aber sowohl Schalt- als auch Automatikwagen fahren.",
  },
  {
    id: "faq-kosten-gesamt",
    category: "kosten",
    question:
      "Was kostet eine PKW-Fahrstunde und womit muss ich insgesamt rechnen?",
    answer:
      "Eine PKW-Übungsstunde (45 Min.) kostet 75 € (Sonderfahrt 85 €). Die Gesamtkosten hängen vor allem von der Anzahl deiner individuellen Übungsstunden ab. Unser Kostenrechner liefert eine transparente Richtwert-Übersicht — alle Details klären wir direkt unter 0173 / 3701144.",
  },
  {
    id: "faq-dauer-normal",
    category: "ablauf",
    question:
      "Wie lange dauert die reguläre Ausbildung bei Fahrschule Stefan Rohde?",
    answer:
      "Bei regelmäßiger Teilnahme am Theorieunterricht und 1–3 Fahrstunden pro Woche schaffen viele Fahrschüler ihren Führerschein in etwa 8 bis 12 Wochen. Den Führerscheinantrag bei der Fahrerlaubnisbehörde Leipzig stoßen wir direkt nach deiner Anmeldung an.",
  },
  {
    id: "faq-standort",
    category: "ablauf",
    question:
      "Wo finde ich Fahrschule Stefan Rohde und wann ist Anmeldung & Theorie?",
    answer:
      "Du findest uns in der Engelsdorfer Str. 263, 04319 Leipzig (Leipzig-Engelsdorf). Anmeldung & Service sind montags und mittwochs von 17:00 – 19:00 Uhr (und telefonisch nach Vereinbarung unter 0173 / 3701144), der Theorieunterricht findet montags und mittwochs von 18:30 – 20:00 Uhr statt.",
  },
  {
    id: "faq-b196",
    category: "b196",
    question: "Was ist B196 und wer darf die 125er-Erweiterung machen?",
    answer:
      "B196 erlaubt dir mit Klasse B das Fahren von 125er-Motorrädern — ohne Prüfung. Voraussetzung: mindestens 25 Jahre alt und seit mindestens 5 Jahren im Besitz der Klasse B. Die Schulung umfasst 4 × 90 Min. Theorie sowie praktische Fahrstunden.",
  },
  {
    id: "faq-asf",
    category: "seminare",
    question: "Was ist ein ASF-Aufbauseminar und wann brauche ich es?",
    answer:
      "Das Aufbauseminar für Fahranfänger (ASF) nach § 35 FeV wird bei Verstößen in der Probezeit angeordnet. Es besteht aus 4 × 135 Minuten Gruppensitzung und einer 30-minütigen Beobachtungsfahrt. Sprich Stefan Rohde für aktuelle Termine gerne direkt unter 0173 / 3701144 an.",
  },
  {
    id: "faq-pruefung-vorbereitung",
    category: "pruefung",
    question:
      "Wie bereitest du mich auf die theoretische und praktische Prüfung vor?",
    answer:
      "Für die Theorie üben wir mit aktuellen Prüfungsfragen. Vor der praktischen Prüfung fahren wir typische Prüfungsstrecken in Leipzig-Engelsdorf und rund um Leipzig und simulieren eine komplette Prüfungsfahrt unter realen Bedingungen.",
  },
  {
    id: "faq-bf17-begleiter",
    category: "ablauf",
    question: "Welche Voraussetzungen müssen Begleitpersonen bei BF17 erfüllen?",
    answer:
      "Jede Begleitperson muss mindestens 30 Jahre alt sein, seit mindestens 5 Jahren ununterbrochen die Fahrerlaubnis Klasse B besitzen und darf zum Zeitpunkt der Antragstellung maximal 1 Punkt im Fahreignungsregister (Flensburg) haben. Du kannst mehrere Begleitpersonen eintragen lassen.",
  },
  {
    id: "faq-ratenzahlung",
    category: "kosten",
    question: "Muss ich den gesamten Betrag sofort bezahlen?",
    answer:
      "Nein — Fahrstunden zahlst du entspannt laufend nach tatsächlichem Fortschritt. Alle Zahlungsmodalitäten besprechen wir persönlich bei der Anmeldung oder vorab telefonisch unter 0173 / 3701144.",
  },
];
