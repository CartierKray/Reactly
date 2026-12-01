/**
 * lib/all-access/toegang.ts  (alleen server)
 *
 * Van cookie naar toegang: geldt de pas nog, dan meteen ja. Is hij
 * verlopen, dan vragen we Stripe of het abonnement nog loopt en geven we een
 * nieuwe pas uit (die de route als cookie terugzet).
 */

import type { NextResponse } from "next/server";

import { LID_COOKIE } from "./aanbod";
import { PAS_COOKIE, SPELING, leesPas, lidCookieOpties, maakPas, pasCookieOpties, type Pas } from "./pas";
import { lopendAbonnement } from "./stripe";
import { isBeheerder } from "@/lib/beheer";

/** Een pas van een beheerder: geen Stripe-klant, maar "beheer:<e-mail>". */
export const isBeheerPas = (pas: Pas) => pas.klant.startsWith("beheer:");
/** Een beheerderspas geldt een jaar en wordt vernieuwd zolang het adres beheerder is. */
export const BEHEER_DUUR = 365 * 24 * 60 * 60;

export type Toegang = { status: "geldig"; pas: Pas; nieuw?: string } | { status: "geen" | "verlopen" };

export async function toegangUitCookie(token: string | undefined): Promise<Toegang> {
  const gelezen = leesPas(token);
  if (!gelezen) return { status: "geen" };
  if (!gelezen.verlopen) return { status: "geldig", pas: gelezen.pas };

  if (isBeheerPas(gelezen.pas)) {
    if (!isBeheerder(gelezen.pas.email)) return { status: "verlopen" };
    const pas: Pas = { ...gelezen.pas, tot: Math.floor(Date.now() / 1000) + BEHEER_DUUR };
    const nieuw = maakPas(pas);
    return nieuw ? { status: "geldig", pas, nieuw } : { status: "verlopen" };
  }

  const abonnement = await lopendAbonnement(gelezen.pas.klant).catch(() => null);
  if (!abonnement) return { status: "verlopen" };
  const pas: Pas = { ...gelezen.pas, plan: abonnement.plan, tot: abonnement.tot + SPELING };
  const nieuw = maakPas(pas);
  return nieuw ? { status: "geldig", pas, nieuw } : { status: "verlopen" };
}

export function zetPasCookies(res: NextResponse, token: string, tot: number) {
  res.cookies.set(PAS_COOKIE, token, pasCookieOpties(tot));
  res.cookies.set(LID_COOKIE, "1", lidCookieOpties(tot));
}

export function wisPasCookies(res: NextResponse) {
  res.cookies.set(PAS_COOKIE, "", { path: "/", maxAge: 0 });
  res.cookies.set(LID_COOKIE, "", { path: "/", maxAge: 0 });
}
