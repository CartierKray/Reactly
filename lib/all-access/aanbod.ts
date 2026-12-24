/**
 * lib/all-access/aanbod.ts
 *
 * Het aanbod van Reactly All Access: één abonnement voor de hele
 * componentenbibliotheek, per maand of per jaar. Deze bedragen toont de
 * site; Stripe rekent af met de prijzen achter STRIPE_PRICE_MAAND en
 * STRIPE_PRICE_JAAR. Houd ze gelijk. Mag ook in de browser draaien.
 */

export type Plan = "maand" | "jaar";

/** Bedragen in euro, inclusief btw. Jaarlijks is tien keer het maandbedrag: twee maanden gratis. */
export const PRIJZEN: Record<Plan, number> = { maand: 49, jaar: 490 };

/** Wat het per maand kost, voor beide plannen. */
export const PER_MAAND: Record<Plan, number> = { maand: PRIJZEN.maand, jaar: PRIJZEN.jaar / 12 };

/** Korting van jaarlijks ten opzichte van twaalf keer maandelijks, in procent. */
export const BESPARING = Math.round((1 - PRIJZEN.jaar / (PRIJZEN.maand * 12)) * 100);

export const PLAN_NAAM: Record<Plan, string> = { maand: "Maandelijks", jaar: "Jaarlijks" };

/** "€ 19" of "€ 12,42": hele bedragen zonder centen. */
export function bedrag(n: number) {
  const heel = Number.isInteger(n);
  return new Intl.NumberFormat("nl-NL", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: heel ? 0 : 2,
    maximumFractionDigits: heel ? 0 : 2,
  }).format(n);
}

export const VOORDELEN = [
  "Alle componenten met broncode",
  "Nieuwe componenten komen er vanzelf bij",
  "React, Next.js en Tailwind CSS v4",
  "Opzeggen wanneer je wilt",
];

/** Cookie die de browser vertelt dat er een pas is (geen geheim; de server controleert de echte pas). */
export const LID_COOKIE = "ra_lid";

/** Vragen over het abonnement: op de startpagina, bij de componenten, op de contactpagina en in de chat. */
export const VRAGEN = [
  {
    q: "Wat krijg ik met All Access?",
    a: "De broncode van alle componenten in de bibliotheek, met per component de installatie, de CSS en een compleet voorbeeld. Nieuwe componenten komen er vanzelf bij zolang je abonnement loopt.",
  },
  {
    q: "Mag ik de componenten in projecten voor klanten gebruiken?",
    a: "Ja. Je mag de code gebruiken in je eigen projecten en in projecten die je voor klanten bouwt. Wat niet mag: de componenten doorverkopen of als eigen bibliotheek of template aanbieden.",
  },
  {
    q: "Hoe zeg ik op?",
    a: "Via je pas op de All Access-pagina ga je met één klik naar het klantportaal. Daar zeg je op, wijzig je je betaalmethode en vind je je facturen. Je houdt toegang tot het einde van de periode die je al betaald hebt.",
  },
  {
    q: "Werkt het met mijn project?",
    a: "De componenten zijn gemaakt voor React 18 of nieuwer met Tailwind CSS v4, in TypeScript. Ze werken in Next.js, maar ook in Vite en andere React-projecten.",
  },
];
