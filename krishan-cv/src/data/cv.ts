/**
 * src/data/cv.ts — de enige contentbron.
 *
 * De website (src/app, src/components) én de PDF (scripts/generate-pdf.ts)
 * lezen uitsluitend hieruit. Pas gegevens dus alléén hier aan en draai daarna
 * `npm run cv:pdf` om de PDF opnieuw te genereren.
 *
 * Bron: CV-PDF "CV - Krishan Ramdin 2026" + expliciete correcties van Krishan.
 * Uitgangspunt: niets verzinnen. Geen resultaten, cijfers, klantnamen of
 * functies die niet in de bron staan.
 *
 * Gecorrigeerde datums (afwijkend van de oorspronkelijke PDF):
 *   - BudgetLease Nederland: PDF "jan 2024 – jan 2025"  → mei 2024 – nov 2024
 *   - Alpha Lease Group:     PDF "jan 2025 – jul 2025"  → dec 2024 – aug 2025 (LinkedIn)
 *
 * Nog aan te vullen (bewust NIET gepubliceerd tot de gegevens bekend zijn):
 *   - AUTO1 Group / WijKopenAuto's: functietitel, periode, locatie en taken
 *     ontbreken in de bron. Voeg ze toe als nieuw item in `experience`
 *     (zie het sjabloon onderaan dit bestand).
 *   - LinkedIn-URL: vul `person.linkedin` in zodra de juiste URL bekend is.
 *   - Portretfoto: zet het bestand in public/images/ en vul `person.photo` in.
 */

export type YearMonth = { year: number; month: number }; // month: 1–12

export type Period = { start: YearMonth; end: YearMonth | "heden" };

export type ExperienceKind = "ondernemerschap" | "commercieel" | "procesindustrie";

export type Experience = {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: Period;
  kind: ExperienceKind;
  /** Korte context onder de functietitel (optioneel). */
  note?: string;
  highlights: string[];
  /** Eigen onderneming (Capital Performance) vs. dienstverband/opdracht. */
  ownCompany?: boolean;
};

export type Venture = {
  id: string;
  name: string;
  domain?: string;
  /** Alleen invullen als de site live en bereikbaar is. */
  url?: string;
  tagline: string;
  description: string;
  services: string[];
};

export type Project = {
  id: string;
  name: string;
  domain?: string;
  url?: string;
  type: string;
  summary: string;
  features: string[];
  stack: string[];
};

export type Education = {
  id: string;
  title: string;
  institution: string;
  location: string;
  years: string;
  note?: string;
};

export type SkillGroup = {
  id: "tech" | "ai" | "business";
  title: string;
  lead: string;
  items: string[];
};

/* ─────────────────────────────────────────────────────────────────────────
   Persoon
   ───────────────────────────────────────────────────────────────────────── */

export const person = {
  name: "Krishan Ramdin",
  firstName: "Krishan",
  initials: "KR",
  location: "Amsterdam, Nederland",
  city: "Amsterdam",
  email: "Krishanramdin_@hotmail.com",
  /** Alleen in de PDF (zie `pdfOptions.showPhone`), niet op de website. */
  phone: { display: "06 10 10 29 52", e164: "+31610102952" },
  /** Onbekend: wordt pas getoond als hier een geverifieerde URL staat. */
  linkedin: null as string | null,
  /** Pad onder /public, bv. "/images/krishan-ramdin.jpg". null = typografisch portret. */
  photo: null as string | null,
  nationality: "Nederlandse",
  driversLicense: "A, B",
  positioning: ["AI & Software Development", "Digital Business", "Commercial Strategy"],
  headline: "Ik bouw digitale producten — en weet hoe je ze verkoopt.",
  intro:
    "Full-stack developer en ondernemer met een stevige commerciële basis. Ik combineer moderne webdevelopment en AI-assisted development met jarenlange ervaring in B2B-sales, accountmanagement en business development.",
  /** Profieltekst voor de PDF (en meta description). */
  profile:
    "Full-stack developer en ondernemer uit Amsterdam die techniek, commercie en ondernemerschap verbindt. Met Capital Performance, BeterLease.nl en Reactly.nl ontwikkel ik websites, webapplicaties en AI-oplossingen en begeleid ik klanten van eerste gesprek tot oplevering. Mijn achtergrond in B2B-sales, accountmanagement en de procesindustrie maakt dat ik klantgericht, resultaatgericht en kwaliteitsbewust werk.",
} as const;

export const pdfOptions = {
  fileName: "Krishan_Ramdin_CV.pdf",
  publicPath: "/downloads/Krishan_Ramdin_CV.pdf",
  /** Telefoonnummer in de PDF tonen. Let op: de PDF is publiek downloadbaar. */
  showPhone: true,
} as const;

/* ─────────────────────────────────────────────────────────────────────────
   Over mij
   ───────────────────────────────────────────────────────────────────────── */

export const about = {
  title: "Techniek, commercie en ondernemerschap — in één persoon.",
  quote: "Ik begrijp wat een klant nodig heeft, vertaal dat naar een digitale oplossing en bouw die zelf.",
  paragraphs: [
    "Mijn loopbaan begon in de farmaceutische procesindustrie, bij Janssen, Sanquin en Abbott. Daar leerde ik werken volgens strikte kwaliteitsnormen (GMP) en processen bewaken waar precisie telt.",
    "Daarna koos ik voor de commerciële kant. Bij Verisure adviseerde en verkocht ik beveiligingsoplossingen aan particulieren en bedrijven en coachte ik salesmedewerkers. In de leasebranche, bij BudgetLease en Alpha Lease Group, was ik verantwoordelijk voor salestrajecten van A tot Z: van advies en voorstel tot de coördinatie tussen bank, klant en autobedrijf.",
    "Intussen volgde ik de opleiding Full-Stack Development bij Winc Academy en startte ik in 2022 mijn eigen onderneming, Capital Performance. Daaronder vallen BeterLease.nl, voor zakelijke autofinanciering, en Reactly.nl, waar ik websites, online marketing en AI-oplossingen ontwikkel.",
    "Die combinatie is mijn kracht: ik begrijp wat een klant nodig heeft, vertaal dat naar een digitale oplossing en bouw die vervolgens zelf — met moderne tooling en AI-assisted development.",
  ],
  pillars: [
    {
      title: "Techniek",
      text: "Full-stack development met Next.js, React en TypeScript, aangevuld met AI-assisted development, AI-integraties en digitale automatisering.",
    },
    {
      title: "Commercie",
      text: "B2B-sales, accountmanagement en relatiebeheer: van acquisitie en klantadvies tot onderhandeling en closing.",
    },
    {
      title: "Ondernemerschap",
      text: "Eigen onderneming sinds 2022, met twee merken: BeterLease.nl voor autofinanciering en Reactly.nl voor web, marketing en AI.",
    },
  ],
} as const;

/* ─────────────────────────────────────────────────────────────────────────
   Expertise
   ───────────────────────────────────────────────────────────────────────── */

export const skills: SkillGroup[] = [
  {
    id: "tech",
    title: "Technologie",
    lead: "Moderne webstack, van interface tot API.",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS / SCSS",
      "Tailwind CSS",
      "SQL",
      "API-integraties",
      "Python",
      "Git / GitHub",
    ],
  },
  {
    id: "ai",
    title: "AI & Development",
    lead: "Sneller en slimmer bouwen met AI.",
    items: [
      "AI-assisted development",
      "Claude Code",
      "ChatGPT",
      "AI-integraties",
      "Prompt-based development",
      "Digitale automatisering",
    ],
  },
  {
    id: "business",
    title: "Business",
    lead: "Commercieel denken, klantgericht handelen.",
    items: [
      "B2B Sales",
      "Accountmanagement",
      "Business Development",
      "Klantacquisitie",
      "Relatiebeheer",
      "Onderhandelingen",
      "Projectbegeleiding",
      "Commerciële strategie",
    ],
  },
];

/** Overige tools en methodes uit het oorspronkelijke CV. */
export const additionalTools = ["Scrum", "Agile", "Jest", "NPM", "Flask", "Postman", "SASS"];

/* ─────────────────────────────────────────────────────────────────────────
   Ondernemerschap
   ───────────────────────────────────────────────────────────────────────── */

export const company = {
  name: "Capital Performance",
  since: "april 2022",
  role: "Eigenaar",
  location: "Amsterdam",
  description:
    "Mijn eigen onderneming en de overkoepelende organisatie voor mijn commerciële en digitale activiteiten. Vanuit Capital Performance combineer ik accountmanagement en sales met full-stack development.",
};

export const ventures: Venture[] = [
  {
    id: "beterlease",
    name: "BeterLease.nl",
    domain: "beterlease.nl",
    tagline: "Zakelijke autofinanciering",
    description:
      "Bemiddeling in financial lease voor ondernemers, met persoonlijk advies en begeleiding van A tot Z.",
    services: [
      "Zakelijke autofinanciering",
      "Financial leasebemiddeling",
      "Klantadvies en begeleiding van A tot Z",
      "Digitale klantprocessen",
      "Commerciële dienstverlening",
    ],
  },
  {
    id: "reactly",
    name: "Reactly.nl",
    domain: "reactly.nl",
    url: "https://www.reactly.nl",
    tagline: "Web, marketing & AI",
    description:
      "Webdesign- en marketingbureau voor websites, online marketing en AI-oplossingen, met maatwerksoftware en digitale producten.",
    services: [
      "Webdesign",
      "Webdevelopment",
      "Online marketing",
      "AI-oplossingen en AI-integraties",
      "Digitale automatisering",
      "Maatwerksoftware en digitale producten",
    ],
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   Werkervaring (nieuwste eerst)
   ───────────────────────────────────────────────────────────────────────── */

export const experience: Experience[] = [
  {
    id: "capital-performance",
    role: "Eigenaar · Senior Accountmanagement & Full-Stack Development",
    organization: "Capital Performance",
    location: "Amsterdam",
    period: { start: { year: 2022, month: 4 }, end: "heden" },
    kind: "ondernemerschap",
    ownCompany: true,
    note: "Eigen onderneming, met BeterLease.nl en Reactly.nl",
    highlights: [
      "Senior accountmanagement, relatiebeheer, sales, closing en copywriting",
      "Full-stack development voor het webdesign- en marketingbureau Reactly.nl",
      "B2B en B2C: acquisitie, klantadvies, onderhandelingen en closing",
    ],
  },
  {
    id: "alpha-lease",
    role: "Senior Accountmanager – Webdesign & Marketing",
    organization: "Alpha Lease Group B.V.",
    location: "Haarlem",
    period: { start: { year: 2024, month: 12 }, end: { year: 2025, month: 8 } },
    kind: "commercieel",
    highlights: [
      "Opzetten van IT-systemen en salesprocessen",
      "Relatiebeheer en het aanbrengen van new business",
      "Technische kennis combineren met commerciële dienstverlening",
      "Klanten ontzorgen; verantwoordelijk voor salestrajecten van A tot Z en KPI's",
    ],
  },
  {
    id: "budgetlease",
    role: "Senior Lease- & Accountmanager (zzp)",
    organization: "BudgetLease Nederland B.V.",
    location: "Gorinchem",
    period: { start: { year: 2024, month: 5 }, end: { year: 2024, month: 11 } },
    kind: "commercieel",
    highlights: [
      "High-ticket sales, closing en klantadvies voor zakelijk leasen",
      "Opstellen van leasevoorstellen en contractbeheer",
      "Communicatie en coördinatie tussen bank, klanten en autobedrijven",
    ],
  },
  {
    id: "verisure",
    role: "Senior Security Expert / Senior Accountmanager",
    organization: "Verisure Nederland",
    location: "Nederland",
    period: { start: { year: 2020, month: 2 }, end: { year: 2022, month: 4 } },
    kind: "commercieel",
    highlights: [
      "Adviseren en verkopen van beveiligingsoplossingen",
      "Coaching en begeleiding van salesmedewerkers (management)",
      "B2B- en B2C-accountmanagement",
    ],
  },
  {
    id: "abbott",
    role: "Process Operator B",
    organization: "Abbott Healthcare Products",
    location: "Weesp",
    period: { start: { year: 2019, month: 2 }, end: { year: 2020, month: 1 } },
    kind: "procesindustrie",
    highlights: [
      "Begeleiden van kwaliteitscontrole en productieprocessen",
      "Bedienen en bewaken van productie-installaties voor Lactulose",
      "Uitvoeren van procescontroles en kwaliteitsmetingen volgens GMP/GMP+",
    ],
  },
  {
    id: "sanquin",
    role: "Process Operator B",
    organization: "Sanquin",
    location: "Amsterdam",
    period: { start: { year: 2015, month: 8 }, end: { year: 2019, month: 1 } },
    kind: "procesindustrie",
    highlights: [],
  },
  {
    id: "janssen",
    role: "Process Operator B (stage & tijdelijk contract)",
    organization: "Janssen Pharmaceutical Companies of Johnson & Johnson",
    location: "Leiden",
    period: { start: { year: 2014, month: 1 }, end: { year: 2014, month: 9 } },
    kind: "procesindustrie",
    highlights: [],
  },
];

export const experienceKinds: Record<ExperienceKind, string> = {
  ondernemerschap: "Ondernemerschap",
  commercieel: "Sales & accountmanagement",
  procesindustrie: "Procesindustrie",
};

/* ─────────────────────────────────────────────────────────────────────────
   Projecten
   ───────────────────────────────────────────────────────────────────────── */

export const projects: Project[] = [
  {
    id: "macrotrack",
    name: "MacroTrack.nl",
    domain: "macrotrack.nl",
    type: "Persoonlijk project · Webapplicatie",
    summary:
      "Eigen webapplicatie waarin gebruikers een profiel aanmaken, hun gegevens bijhouden en hun voortgang volgen in een persoonlijk dashboard.",
    features: ["Gebruikersprofielen", "Tracking", "Persoonlijk dashboard", "Digitale productontwikkeling"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "reactly-platform",
    name: "Reactly.nl — website & klantplatform",
    domain: "reactly.nl",
    url: "https://www.reactly.nl",
    type: "Zakelijk project · Reactly",
    summary:
      "De website en het klantplatform van Reactly: snel, SEO-gericht en gebouwd rond leadgeneratie, met een AI-assistent en een intern dashboard.",
    features: [
      "AI-chatassistent op basis van Claude (Anthropic), met OpenAI als terugval en streaming antwoorden",
      "Offerte-aanvraag in stappen met validatie",
      "Leadverwerking via Resend, met rate limiting en spambescherming",
      "Intern dashboard voor leads, e-mail en campagnes, met koppelingen voor Google Ads en Meta",
      "Cookietoestemming: tracking pas na akkoord van de bezoeker",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Anthropic API", "Resend"],
  },
];

/* ─────────────────────────────────────────────────────────────────────────
   Opleidingen, cursussen, talen
   ───────────────────────────────────────────────────────────────────────── */

export const education: Education[] = [
  {
    id: "winc",
    title: "Full-Stack Development",
    institution: "Winc Academy",
    location: "Amsterdam",
    years: "2022 – 2023",
    note: "Opleiding op hbo-niveau, erkend door NRTO/CRKBO",
  },
  {
    id: "roc",
    title: "Laboratorium Techniek | Allround Analist (mbo niveau 3)",
    institution: "ROC van Amsterdam | Flevoland",
    location: "Amsterdam",
    years: "2012 – 2015",
  },
  {
    id: "vmbo",
    title: "VMBO-T (theoretische leerweg)",
    institution: "Hervormd Lyceum West",
    location: "Amsterdam",
    years: "2006 – 2011",
  },
];

export const courses = [
  {
    id: "abv",
    title: "Adviseur in de Beveiliging (ABV)",
    institution: "CertoPlan",
    date: "aug 2021",
    summary:
      "Afgeronde cursus over beveiligingstechnologie en -advies voor particulieren en bedrijven: risicoanalyses, inbraak- en brandbeveiliging, alarmsystemen, cameratoezicht, toegangscontrole en het opstellen van beveiligingsplannen.",
  },
];

export const languages = ["Nederlands", "Engels"];

/* ─────────────────────────────────────────────────────────────────────────
   Helpers (gedeeld door website en PDF)
   ───────────────────────────────────────────────────────────────────────── */

const MONTHS = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"];

export function formatYearMonth(ym: YearMonth): string {
  return `${MONTHS[ym.month - 1]} ${ym.year}`;
}

export function formatPeriod(p: Period): string {
  const end = p.end === "heden" ? "heden" : formatYearMonth(p.end);
  return `${formatYearMonth(p.start)} – ${end}`;
}

/** Duur in maanden, inclusief begin- en eindmaand. */
export function periodMonths(p: Period, now: Date = new Date()): number {
  const end = p.end === "heden" ? { year: now.getFullYear(), month: now.getMonth() + 1 } : p.end;
  return (end.year - p.start.year) * 12 + (end.month - p.start.month) + 1;
}

export function formatDuration(p: Period, now?: Date): string {
  const m = periodMonths(p, now);
  const y = Math.floor(m / 12);
  const r = m % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} jaar`);
  if (r) parts.push(`${r} ${r === 1 ? "maand" : "maanden"}`);
  return parts.join(" en ");
}

/* Sjabloon voor AUTO1 Group / WijKopenAuto's — invullen en in `experience`
   plaatsen (op de juiste chronologische plek) zodra de gegevens bekend zijn:

  {
    id: "auto1",
    role: "<functietitel>",
    organization: "AUTO1 Group / WijKopenAuto's",
    location: "<plaats>",
    period: { start: { year: 0, month: 0 }, end: { year: 0, month: 0 } },
    kind: "commercieel",
    highlights: ["<taak of verantwoordelijkheid>"],
  },
*/
