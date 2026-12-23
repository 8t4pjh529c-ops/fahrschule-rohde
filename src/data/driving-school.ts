export type BranchId = "friedrichsfehn" | "edewecht" | "eversten";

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

export const PRICE_DISCLAIMER =
  "Unverbindliche Beispiel-Richtwerte — verbindliche Preise direkt bei Fahrschule Rohde (04486 / 8334) erfragen.";

export const SCHOOL_INFO = {
  name: "Fahrschule Rohde",
  legalName: "Fahrschule Rohde, Inhaber Frank Wichmann",
  owner: "Frank Wichmann",
  claim: "Ammerland & Oldenburg",
  city: "Edewecht",
  street: "Friedrichsfehner Str. 28",
  postalCode: "26188",
  phone: "04486 / 8334",
  phoneHref: "tel:+4944868334",
  email: "fahrschule.rohde@gmail.com",
  website: "fahrschule-rohde.de",
  vatId: "DE338911630",
  branchesCount: 3,
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Klassen", href: "/#klassen" },
  { label: "Kostenrechner", href: "/#kostenrechner" },
  { label: "Theorieplan", href: "/#theorieplan" },
  { label: "Fuhrpark", href: "/#fuhrpark" },
  { label: "Team", href: "/#team" },
  { label: "FAQ", href: "/#faq" },
];

export const BRANCHES: Branch[] = [
  {
    id: "friedrichsfehn",
    name: "Hauptsitz Friedrichsfehn",
    shortName: "Friedrichsfehn",
    street: "Friedrichsfehner Str. 28",
    postalCode: "26188",
    city: "Edewecht",
    district: "Friedrichsfehn (Hauptsitz)",
    phone: "04486 / 8334",
    email: "fahrschule.rohde@gmail.com",
    openingHours: [
      { label: "Mo & Mi · Anmeldung & Service", hours: "17:00 – 19:00 Uhr" },
      { label: "Mo & Mi · Theorieunterricht", hours: "19:00 – 20:30 Uhr" },
    ],
    transitHint: "Im Ortskern von Friedrichsfehn (Gemeinde Edewecht)",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Fahrschule+Rohde+Friedrichsfehner+Str.+28+26188+Edewecht",
    coordinates: { lat: 53.1722, lng: 8.1766 },
  },
  {
    id: "edewecht",
    name: "Filiale Edewecht",
    shortName: "Edewecht",
    street: "Hauptstr. 138",
    postalCode: "26188",
    city: "Edewecht",
    district: "Edewecht Zentrum",
    phone: "04486 / 8334",
    email: "fahrschule.rohde@gmail.com",
    openingHours: [
      { label: "Di & Do · Anmeldung & Service", hours: "17:00 – 19:00 Uhr" },
      { label: "Di & Do · Theorieunterricht", hours: "19:00 – 20:30 Uhr" },
    ],
    transitHint: "An der Hauptstraße im Zentrum von Edewecht",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Fahrschule+Rohde+Hauptstr.+138+26188+Edewecht",
    coordinates: { lat: 53.1227, lng: 8.0373 },
  },
  {
    id: "eversten",
    name: "Filiale Oldenburg-Eversten",
    shortName: "Oldenburg-Eversten",
    street: "Edewechter Landstr. 82",
    postalCode: "26131",
    city: "Oldenburg",
    district: "Oldenburg-Eversten",
    phone: "04486 / 8334",
    email: "fahrschule.rohde@gmail.com",
    openingHours: [
      { label: "Di & Do · Anmeldung & Service", hours: "17:00 – 19:00 Uhr" },
      { label: "Di & Do · Theorieunterricht", hours: "19:00 – 20:30 Uhr" },
    ],
    transitHint: "Gut erreichbar aus Oldenburg-Eversten und Richtung Ammerland",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Fahrschule+Rohde+Edewechter+Landstr.+82+26131+Oldenburg",
    coordinates: { lat: 53.1263, lng: 8.1858 },
  },
];

export const LICENSE_CATEGORIES: LicenseCategory[] = [
  {
    id: "pkw",
    label: "PKW",
    description: "Klasse B, B197 (Automatik lernen, Schalter fahren), Begleitetes Fahren ab 17 und B78.",
  },
  {
    id: "motorrad",
    label: "Motorrad & Roller",
    description: "Von AM (Roller) über A1/A2 bis zur offenen Klasse A — plus B196-Erweiterung.",
  },
  {
    id: "anhaenger",
    label: "Anhänger & Traktor",
    description: "BE, B96 und Klasse T für landwirtschaftliche Zugmaschinen.",
  },
  {
    id: "seminare",
    label: "Seminare & Extras",
    description: "ASF-Aufbauseminar, Auffrischungsfahrten und C/CE auf Anfrage.",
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
    lessonPrice: 55,
    specialLessonPrice: 65,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "ca. 8 – 12 Wochen",
    highlights: [
      "Klassische Ausbildung auf dem Schaltwagen",
      "12 Pflicht-Sonderfahrten (Überland, Autobahn, Nacht)",
      "Theorie an drei Standorten im Ammerland & Oldenburg",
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
    lessonPrice: 57,
    specialLessonPrice: 67,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "ca. 8 – 10 Wochen",
    badge: "Beliebt",
    highlights: [
      "Praktische Prüfung entspannt auf Automatik",
      "Mind. 10 Schaltstunden + 15 Min. Testfahrt",
      "Danach Automatik und Schaltwagen fahren",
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
    lessonPrice: 55,
    specialLessonPrice: 65,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "Start ab 16,5 Jahren",
    highlights: [
      "Mit B oder B197 kombinierbar",
      "Ein Jahr wertvolle Fahrpraxis in Begleitung sammeln",
      "Nachweislich geringeres Unfallrisiko in der Probezeit",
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
    lessonPrice: 57,
    specialLessonPrice: 67,
    theoryUnits: 14,
    specialLessonsRequired: 12,
    examFees: STD_EXAM,
    durationHint: "ca. 7 – 10 Wochen",
    highlights: [
      "Ausbildung komplett auf Automatikfahrzeugen",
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
    lessonPrice: 62,
    specialLessonPrice: 72,
    theoryUnits: 16,
    specialLessonsRequired: 12,
    examFees: MOTO_EXAM,
    durationHint: "ca. 6 – 10 Wochen",
    highlights: [
      "Direkteinstieg ab 24 Jahren oder Aufstieg nach 2 Jahren A2",
      "Motorrad-zu-Motorrad-Begleitung mit klarer Funkverbindung",
      "Ausbildung durch erfahrene Motorrad-Fahrlehrer",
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
    lessonPrice: 60,
    specialLessonPrice: 70,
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
    lessonPrice: 56,
    specialLessonPrice: 66,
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
      "Unabhängige Mobilität ab 16 Jahren — auch auf Landstraßen im Ammerland.",
  },
  {
    id: "klasse-b196",
    code: "B196",
    name: "125er-Erweiterung ohne Prüfung",
    category: "motorrad",
    minAge: 25,
    baseFee: 290,
    lessonPrice: 56,
    specialLessonPrice: 56,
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
    lessonPrice: 50,
    specialLessonPrice: 50,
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
    lessonPrice: 65,
    specialLessonPrice: 72,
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
    id: "klasse-t",
    code: "T",
    name: "Landwirtschaftliche Zugmaschinen",
    category: "anhaenger",
    minAge: 16,
    baseFee: 300,
    lessonPrice: 55,
    specialLessonPrice: 55,
    theoryUnits: 14,
    specialLessonsRequired: 0,
    examFees: STD_EXAM,
    durationHint: "ca. 4 – 8 Wochen",
    highlights: [
      "Zugmaschinen bis 60 km/h (land- & forstwirtschaftlich)",
      "Passend für Landwirtschaft im Ammerland",
      "Frank Wichmann bildet Klasse T selbst aus",
    ],
    description:
      "Klasse T für Traktoren und selbstfahrende Arbeitsmaschinen — praxisnah für Landwirtschaft und Lohnunternehmen.",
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
      "Das ASF-Seminar leiten Frank Wichmann und Nils Becker als zertifizierte Seminarleiter.",
  },
  {
    id: "seminar-auffrischung",
    code: "AUF",
    name: "Auffrischungsfahrten & C/CE",
    category: "seminare",
    minAge: 18,
    baseFee: 0,
    lessonPrice: 60,
    specialLessonPrice: 60,
    theoryUnits: 0,
    specialLessonsRequired: 0,
    examFees: { theory: 0, practical: 0, tuevTotal: 0 },
    durationHint: "Nach Absprache",
    highlights: [
      "Auffrischungsfahrten für Wiedereinsteiger",
      "Klassen C/CE auf Anfrage",
      "Individueller Termin direkt mit dem Team",
    ],
    description:
      "Lange nicht gefahren oder LKW-Führerschein gewünscht? Sprich uns an — wir planen individuell.",
  },
];

export const THEORY_SCHEDULE: TheorySession[] = [
  {
    id: "ff-mo-1",
    branchId: "friedrichsfehn",
    day: "Montag",
    dayShort: "Mo",
    startTime: "19:00",
    endTime: "20:30",
    lessonNumber: "Lektion 1",
    topic: "Persönliche Voraussetzungen & Risikofaktor Mensch",
    instructorName: "Frank Wichmann",
    totalSeats: 16,
    availableSeats: 6,
  },
  {
    id: "ff-mi-2",
    branchId: "friedrichsfehn",
    day: "Mittwoch",
    dayShort: "Mi",
    startTime: "19:00",
    endTime: "20:30",
    lessonNumber: "Lektion 7",
    topic: "Vorfahrt, Verkehrsregelungen & Kreuzungssituationen",
    instructorName: "Nils Becker",
    totalSeats: 16,
    availableSeats: 4,
  },
  {
    id: "ed-di-1",
    branchId: "edewecht",
    day: "Dienstag",
    dayShort: "Di",
    startTime: "19:00",
    endTime: "20:30",
    lessonNumber: "Lektion 4",
    topic: "Straßenverkehrssystem, Bahnübergänge & Nutzung der Fahrbahn",
    instructorName: "Christian Grützner",
    totalSeats: 16,
    availableSeats: 5,
  },
  {
    id: "ed-do-2",
    branchId: "edewecht",
    day: "Donnerstag",
    dayShort: "Do",
    startTime: "19:00",
    endTime: "20:30",
    lessonNumber: "Lektion 11",
    topic: "Verhalten in besonderen Situationen & Folgen von Verstößen",
    instructorName: "Frank Wichmann",
    totalSeats: 16,
    availableSeats: 8,
  },
  {
    id: "ev-di-1",
    branchId: "eversten",
    day: "Dienstag",
    dayShort: "Di",
    startTime: "19:00",
    endTime: "20:30",
    lessonNumber: "Lektion 6",
    topic: "Verkehrszeichen, Zusatzzeichen & Verkehrseinrichtungen",
    instructorName: "Nils Becker",
    totalSeats: 14,
    availableSeats: 3,
  },
  {
    id: "ev-do-2",
    branchId: "eversten",
    day: "Donnerstag",
    dayShort: "Do",
    startTime: "19:00",
    endTime: "20:30",
    lessonNumber: "Zusatzstoff A",
    topic: "Motorrad-Spezifika: Bremsphysik, Kurventechnik & Schutzkleidung",
    isMotorcycleExtra: true,
    instructorName: "Nils Becker",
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
    imageAlt: "Ausbildungs-PKW mit Schaltung der Fahrschule Rohde",
    features: [
      "Schaltwagen für Klasse B und B197-Schaltstunden",
      "Doppelte Pedalerie für sicheres Eingreifen",
      "Beispielhafte Ausstattung — aktuelle Fahrzeuge vor Ort erfragen",
    ],
    description:
      "Übersichtlich und ideal für ruhige Landstraßen im Ammerland ebenso wie den Stadtverkehr in Oldenburg.",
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
    imageAlt: "Automatik-Fahrschulwagen für B197 und B78 bei Fahrschule Rohde",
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
    imageAlt: "Fahrschulmotorrad der Fahrschule Rohde",
    features: [
      "Passende Maschinen für A1, A2 und A",
      "Begleitung Motorrad-zu-Motorrad mit Funk",
      "Beispielhafte Ausstattung — aktuelle Fahrzeuge vor Ort erfragen",
    ],
    description:
      "Agile Schulungsmaschinen für Grundfahraufgaben und kurvige Überlandstrecken im Ammerland.",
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
    imageAlt: "Fahrschul-Gespann für BE und B96 bei Fahrschule Rohde",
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
    id: "frank-wichmann",
    name: "Frank Wichmann",
    role: "Inhaber, Ausbildungsfahrlehrer & ASF-Seminarleiter",
    branchIds: ["friedrichsfehn", "edewecht", "eversten"],
    specialties: ["Klasse B/BE", "A", "C1/C1E", "C/CE", "T"],
    experienceYears: 0,
    quote:
      "Inhaber und Ausbildungsfahrlehrer — Ansprechpartner für die Klassen B/BE, A, C1/C1E, C/CE und T sowie für ASF-Seminare.",
    initials: "FW",
  },
  {
    id: "nils-becker",
    name: "Nils Becker",
    role: "Fahrlehrer & Seminarleiter ASF / FES",
    branchIds: ["friedrichsfehn", "edewecht", "eversten"],
    specialties: ["Klasse A", "B", "CE", "ASF", "FES"],
    experienceYears: 0,
    quote:
      "Fahrlehrer für die Klassen A, B und CE sowie Seminarleiter für ASF und FES.",
    initials: "NB",
  },
  {
    id: "christian-gruetzner",
    name: "Christian Grützner",
    role: "Fahrlehrer",
    branchIds: ["friedrichsfehn", "edewecht"],
    specialties: ["Klasse B", "BE", "C1", "C1E", "C"],
    experienceYears: 0,
    quote:
      "Fahrlehrer für die Klassen B, BE, C1, C1E und C.",
    initials: "CG",
  },
  {
    id: "bianca-bruns",
    name: "Bianca Bruns",
    role: "Fahrlehrerin, Service & Backoffice",
    branchIds: ["friedrichsfehn", "edewecht"],
    specialties: ["Klasse B/BE", "Service", "Backoffice"],
    experienceYears: 0,
    quote:
      "Fahrlehrerin der Klassen B/BE sowie Ansprechpartnerin für Service und Backoffice.",
    initials: "BB",
  },
  {
    id: "martina-rohde",
    name: "Martina Rohde",
    role: "Service, Anmeldung & Backoffice",
    branchIds: ["friedrichsfehn", "edewecht", "eversten"],
    specialties: ["Anmeldung", "Service", "Backoffice"],
    experienceYears: 0,
    quote:
      "Persönliche Ansprechpartnerin für Service, Anmeldung und Backoffice.",
    initials: "MR",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "rev-1",
    author: "Lukas M.",
    licenseClass: "B197",
    branchId: "friedrichsfehn",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Mit B197 direkt im ersten Anlauf bestanden. Die Schaltstunden waren super strukturiert und Frank blieb selbst im Feierabendverkehr komplett entspannt.",
  },
  {
    id: "rev-2",
    author: "Sophie K.",
    licenseClass: "Klasse B",
    branchId: "edewecht",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Theorie in Edewecht dienstags und donnerstags passte perfekt neben Schule. Christian hat geduldig jede Frage beantwortet.",
  },
  {
    id: "rev-3",
    author: "Jonas W.",
    licenseClass: "Klasse A",
    branchId: "eversten",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Nils fährt selbst mit dem Motorrad hinterher und gibt über Funk präzise Tipps zur Linienwahl. Super Betreuung in Oldenburg-Eversten.",
  },
  {
    id: "rev-4",
    author: "Miriam S.",
    licenseClass: "BF17",
    branchId: "friedrichsfehn",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "Bianca hat mir die Nervosität vor dem Prüfungsgespräch genommen. Anmeldung und Papierkram liefen unkompliziert mit dem ganzen Team.",
  },
  {
    id: "rev-5",
    author: "Daniel H.",
    licenseClass: "BE",
    branchId: "edewecht",
    rating: 5,
    date: "Beispiel-Stimme",
    text: "In wenigen Wochen den BE-Schein für unseren Wohnwagen gemacht. Die Rangier-Tipps nutze ich heute auf jedem Campingplatz.",
  },
  {
    id: "rev-6",
    author: "Lea T.",
    licenseClass: "Klasse B",
    branchId: "eversten",
    rating: 4,
    date: "Beispiel-Stimme",
    text: "Familiäre Atmosphäre und ein Theorieunterricht, bei dem man nicht einschläft. Klare Empfehlung für Oldenburg und das Ammerland.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-b197-unterschied",
    category: "b197",
    question: "Was genau ist der Vorteil von B197 gegenüber der klassischen Klasse B?",
    answer:
      "Bei B197 absolvierst du mindestens 10 Schaltstunden und zeigst deinem Fahrlehrer in einer 15-minütigen Testfahrt, dass du sicher schaltest. Die praktische Prüfung fährst du anschließend entspannt auf einem Automatikfahrzeug — darfst danach aber sowohl Schalt- als auch Automatikwagen fahren.",
  },
  {
    id: "faq-kosten-gesamt",
    category: "kosten",
    question: "Mit welchen Gesamtkosten muss ich für den Führerschein Klasse B rechnen?",
    answer:
      "Die Gesamtkosten hängen vor allem von der Anzahl deiner individuellen Übungsstunden ab. Unser Kostenrechner liefert eine unverbindliche Beispiel-Richtwert-Aufstellung. Verbindliche Preise erfragst du direkt bei Fahrschule Rohde unter 04486 / 8334.",
  },
  {
    id: "faq-dauer-normal",
    category: "ablauf",
    question: "Wie lange dauert die reguläre Ausbildung bei Fahrschule Rohde?",
    answer:
      "Bei regelmäßiger Teilnahme am Theorieunterricht und 1–3 Fahrstunden pro Woche schaffen viele Fahrschüler ihren Führerschein in etwa 8 bis 12 Wochen. Den Führerscheinantrag bei der zuständigen Behörde stoßen wir direkt nach deiner Anmeldung an.",
  },
  {
    id: "faq-standorte",
    category: "ablauf",
    question: "Wo finde ich Fahrschule Rohde und wann hat das Büro geöffnet?",
    answer:
      "Wir sind an drei Standorten: Friedrichsfehn (Friedrichsfehner Str. 28, Hauptsitz, Mo & Mi), Edewecht (Hauptstr. 138, Di & Do) und Oldenburg-Eversten (Edewechter Landstr. 82, Di & Do). Anmeldung & Service jeweils 17:00 – 19:00 Uhr, danach Theorieunterricht von 19:00 – 20:30 Uhr.",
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
      "Das Aufbauseminar für Fahranfänger (ASF) nach § 35 FeV wird bei Verstößen in der Probezeit angeordnet. Es besteht aus 4 × 135 Minuten Gruppensitzung und einer 30-minütigen Beobachtungsfahrt. Unsere Seminarleiter Frank Wichmann und Nils Becker führen es durch.",
  },
  {
    id: "faq-klasse-t",
    category: "seminare",
    question: "Bildet ihr auch für Klasse T (Traktor) aus?",
    answer:
      "Ja. Die Klasse T für landwirtschaftliche Zugmaschinen gehört zu unserem Angebot. Wende dich für Termine und Ablauf bitte direkt an uns unter 04486 / 8334.",
  },
  {
    id: "faq-theorie-filialwechsel",
    category: "ablauf",
    question: "Kann ich Theorie-Lektionen flexibel an allen Standorten besuchen?",
    answer:
      "Ja. Als angemeldete Schülerin oder Schüler kannst du Lektionen flexibel zwischen Friedrichsfehn (Mo & Mi), Edewecht (Di & Do) und Oldenburg-Eversten (Di & Do) kombinieren, um die Pflichteinheiten zügig abzuschließen.",
  },
  {
    id: "faq-pruefung-vorbereitung",
    category: "pruefung",
    question: "Wie bereitet ihr mich auf die theoretische und praktische Prüfung vor?",
    answer:
      "Für die Theorie üben wir mit aktuellen Prüfungsfragen. Vor der praktischen Prüfung fahren wir typische Strecken in Edewecht, Oldenburg und Umgebung und simulieren eine komplette Prüfungsfahrt unter realen Bedingungen.",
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
      "Zahlungsmodalitäten besprichst du persönlich mit uns bei der Anmeldung. Alle Beträge im Kostenrechner sind unverbindliche Beispiel-Richtwerte — verbindliche Preise bekommst du unter 04486 / 8334.",
  },
];
