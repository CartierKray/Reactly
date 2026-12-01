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
