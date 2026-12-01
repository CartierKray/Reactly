/**
 * lib/all-access/pas.ts  (alleen server)
 *
 * De All Access-pas: een ondertekend cookie (HMAC-SHA256 met
 * ALL_ACCESS_SECRET) met de Stripe-klant, het plan en tot wanneer de pas
 * zonder nieuwe controle geldig is. Geen database nodig: Stripe is de bron
 * van waarheid, de pas is een snelle kopie. Verloopt hij, dan kijken we bij
 * Stripe of het abonnement nog loopt en geven we een nieuwe uit.
 *
 * Zonder ALL_ACCESS_SECRET (minstens 32 tekens) is er online geen pas; lokaal
 * draait er dan een vaste ontwikkelsleutel.
 */

import crypto from "node:crypto";

import type { Plan } from "./aanbod";

export const PAS_COOKIE = "ra_pas";

export type Pas = {
  v: 1;
  /** Stripe-klant (cus_…). */
  klant: string;
  email?: string;
  plan: Plan;
  /** Unix-tijd (seconden) tot wanneer de pas zonder controle geldt. */
  tot: number;
};

/** Twee dagen speling na het einde van een betaalde periode. */
export const SPELING = 2 * 24 * 60 * 60;

function sleutel(): string | null {
  const geheim = process.env.ALL_ACCESS_SECRET;
  if (geheim && geheim.length >= 32) return geheim;
  if (process.env.NODE_ENV !== "production") return "reactly-lokale-ontwikkelsleutel-niet-voor-productie";
  return null;
}

export const pasMogelijk = () => sleutel() !== null;

function teken(soort: string, data: string, geheim: string) {
  return crypto.createHmac("sha256", geheim).update(`${soort}.${data}`).digest("base64url");
}

function maak(soort: string, inhoud: object): string | null {
  const geheim = sleutel();
  if (!geheim) return null;
  const data = Buffer.from(JSON.stringify(inhoud)).toString("base64url");
  return `${data}.${teken(soort, data, geheim)}`;
}

function lees<T>(soort: string, token: string | undefined | null): T | null {
  const geheim = sleutel();
  if (!token || !geheim) return null;
  const [data, handtekening] = token.split(".");
  if (!data || !handtekening) return null;
  const a = Buffer.from(handtekening);
  const b = Buffer.from(teken(soort, data, geheim));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    return JSON.parse(Buffer.from(data, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function maakPas(pas: Omit<Pas, "v">): string | null {
  return maak("pas", { v: 1, ...pas });
}

/** De pas uit het cookie, met of hij nog zonder controle geldt. */
export function leesPas(token: string | undefined | null): { pas: Pas; verlopen: boolean } | null {
  const pas = lees<Pas>("pas", token);
  if (!pas || pas.v !== 1 || !pas.klant) return null;
  return { pas, verlopen: pas.tot * 1000 < Date.now() };
}

/** Het cookie blijft langer staan dan de pas zelf, zodat we hem kunnen vernieuwen. */
export function pasCookieOpties(tot: number) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    expires: new Date(Math.max(tot * 1000, Date.now()) + 60 * 24 * 60 * 60 * 1000),
  };
}

/** Het open hulpcookie voor de browser ("er is een pas"); bevat niets geheims. */
export function lidCookieOpties(tot: number) {
  return { ...pasCookieOpties(tot), httpOnly: false };
}

/* ── Inloglink ──────────────────────────────────────────────────────────── */

type Inlog = { klant: string; email: string; exp: number };

/** Een inloglink die een kwartier geldig is. */
export function maakInlogToken(klant: string, email: string): string | null {
  return maak("inlog", { klant, email, exp: Math.floor(Date.now() / 1000) + 15 * 60 } satisfies Inlog);
}

export function leesInlogToken(token: string | undefined | null): Inlog | null {
  const inlog = lees<Inlog>("inlog", token);
  if (!inlog || !inlog.klant || inlog.exp * 1000 < Date.now()) return null;
  return inlog;
}
