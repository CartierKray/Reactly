/**
 * lib/site.ts
 *
 * Eén bron voor bedrijfsgegevens. Navigatie, footer, contactpagina, chat en
 * structured data lezen allemaal hieruit, zodat een nummer of adres nooit op
 * de ene plek anders is dan op de andere.
 */

import { holidayName } from "./holidays";

/**
 * www.reactly.nl is de website voor klanten die hun site laten maken (eigen
 * project: reactly-landingspagina). Dit project is Reactly All Access, voor
 * developers en designers. Alles wat met een opdracht te maken heeft, linkt
 * daarom naar de hoofdsite.
 */
const HOOFDSITE = "https://www.reactly.nl";
export const BUREAU = {
  home: HOOFDSITE,
  aanvraag: `${HOOFDSITE}/#aanvraag`,
  privacy: `${HOOFDSITE}/privacybeleid`,
  voorwaarden: `${HOOFDSITE}/algemene-voorwaarden`,
} as const;

/**
 * Het adres van deze site. Zonder eigen domein aan het Vercel-project is dat
 * het vercel.app-adres van productie, anders all-access.reactly.nl.
 * NEXT_PUBLIC_SITE_URL gaat altijd voor.
 */
function siteUrl(): string {
  const vast = process.env.NEXT_PUBLIC_SITE_URL;
  if (vast) return vast.replace(/\/+$/, "");
  const vercel = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel?.endsWith(".vercel.app")) return `https://${vercel}`;
  return "https://all-access.reactly.nl";
}

export const SITE = {
  name: "Reactly",
  /** De naam van deze site, voor titels en deelkaarten. */
  titel: "Reactly All Access",
  url: siteUrl(),
  tagline: "Componenten voor developers en designers",
  description:
    "De componentenbibliotheek van Reactly voor developers en designers: React-componenten met Tailwind CSS v4 om live te bekijken, te kopiëren en mee verder te bouwen.",
  email: "info@reactly.nl",
  phone: {
    display: "+31 (0)6 18 89 13 46",
    href: "tel:+31618891346",
    e164: "+31618891346",
  },
  whatsapp: {
    href: "https://wa.me/31618891346?text=" +
      encodeURIComponent("Hallo Reactly, ik heb een vraag over All Access."),
  },
  address: {
    street: "Staalstraat 103",
    postalCode: "1951 MA",
    city: "Velsen-Noord",
    country: "NL",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Staalstraat 103, 1951 MA Velsen-Noord"),
  },
  social: {
    instagram: "https://www.instagram.com/reactly.nl/",
  },
} as const;

export type OpeningDay = { day: string; short: string; open?: string; close?: string };

/** Openingstijden zoals ze op de vorige site stonden. Op feestdagen zijn we gesloten. */
export const OPENING_HOURS: OpeningDay[] = [
  { day: "Maandag", short: "Ma", open: "08:00", close: "19:00" },
  { day: "Dinsdag", short: "Di", open: "08:00", close: "19:00" },
  { day: "Woensdag", short: "Wo", open: "08:00", close: "19:00" },
  { day: "Donderdag", short: "Do", open: "08:00", close: "19:00" },
  { day: "Vrijdag", short: "Vr", open: "08:00", close: "19:00" },
  { day: "Zaterdag", short: "Za", open: "08:00", close: "16:00" },
  { day: "Zondag", short: "Zo" },
];

export const formatHours = (d: OpeningDay) => (d.open ? `${d.open} – ${d.close}` : "Gesloten");

/** De dag en het tijdstip in Nederland, ook als de server in UTC draait. */
function amsterdamNow(now: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    weekday: "short",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const index = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(get("weekday"));
  return {
    index: index < 0 ? 0 : index,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    holiday: holidayName(Number(get("year")), Number(get("month")), Number(get("day"))),
  };
}

const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

/** Zijn we op dit moment bereikbaar? (Voor de chat en de terugbelkaart.) */
export function isOpenNow(now: Date = new Date()): boolean {
  const { index, minutes, holiday } = amsterdamNow(now);
  const d = OPENING_HOURS[index];
  if (holiday || !d?.open || !d?.close) return false;
  return minutes >= toMinutes(d.open) && minutes < toMinutes(d.close);
}

/** "Vandaag bereikbaar van 08:00 tot 19:00", "Vandaag gesloten" of "Vandaag gesloten, het is eerste kerstdag". */
export function todayOpeningLabel(now: Date = new Date()): string {
  const { index, holiday } = amsterdamNow(now);
  const d = OPENING_HOURS[index];
  if (holiday) return `Vandaag gesloten, het is ${holiday}`;
  if (!d?.open || !d?.close) return "Vandaag gesloten";
  return `Vandaag bereikbaar van ${d.open} tot ${d.close}`;
}

/** Hetzelfde bedrijf als op www.reactly.nl, met hetzelfde kenmerk (@id). */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${BUREAU.home}/#organization`,
    name: SITE.name,
    url: BUREAU.home,
    email: SITE.email,
    telephone: SITE.phone.e164,
    image: `${BUREAU.home}/opengraph-image.jpg`,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      postalCode: SITE.address.postalCode,
      addressLocality: SITE.address.city,
      addressCountry: SITE.address.country,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00",
      },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "16:00" },
    ],
    sameAs: [SITE.social.instagram],
    areaServed: "NL",
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.titel,
    description: SITE.description,
    inLanguage: "nl-NL",
    publisher: { "@id": `${BUREAU.home}/#organization` },
  };
}
