/**
 * lib/account/sessie.ts  (alleen server)
 *
 * Wie kijkt er in het ledendashboard (/account)?
 *
 *  - een lid: de All Access-pas (cookie ra_pas) met zijn eigen Stripe-klant.
 *    Is de pas verlopen, dan vragen we Stripe of het abonnement nog loopt;
 *  - een beheerder: ingelogd op het interne dashboard, of met een
 *    beheerderspas (cartierkray@gmail.com en ADMIN_EMAILS). Een beheerder ziet
 *    elk account: ?lid=cus_… kiest het lid.
 *
 * Een lid kan nooit bij een ander account: de klant komt altijd uit zijn eigen
 * ondertekende pas, nooit uit de URL of het verzoek.
 */

import { cookies } from "next/headers";

import type { Plan } from "@/lib/all-access/aanbod";
import { PAS_COOKIE, leesPas } from "@/lib/all-access/pas";
import { lopendAbonnement } from "@/lib/all-access/stripe";
import { isBeheerPas } from "@/lib/all-access/toegang";
import { isBeheerder } from "@/lib/beheer";
import { SESSION_COOKIE, verifySession } from "@/lib/dashboard/auth";

export type AccountSessie = {
  beheerder: boolean;
  /** De eigen Stripe-klant (leden); null voor een beheerder zonder abonnement. */
  klant: string | null;
  email: string | null;
  plan: Plan | null;
};

export async function accountSessie(): Promise<AccountSessie | null> {
  const jar = cookies();
  const gelezen = leesPas(jar.get(PAS_COOKIE)?.value);

  if (gelezen && isBeheerPas(gelezen.pas) && isBeheerder(gelezen.pas.email)) {
    return { beheerder: true, klant: null, email: gelezen.pas.email ?? null, plan: "jaar" };
  }
  if (await verifySession(jar.get(SESSION_COOKIE)?.value)) {
    return { beheerder: true, klant: null, email: null, plan: "jaar" };
  }
  if (!gelezen || isBeheerPas(gelezen.pas)) return null;

  if (!gelezen.verlopen) return { beheerder: false, klant: gelezen.pas.klant, email: gelezen.pas.email ?? null, plan: gelezen.pas.plan };
  const abonnement = await lopendAbonnement(gelezen.pas.klant).catch(() => null);
  if (!abonnement) return null;
  return { beheerder: false, klant: gelezen.pas.klant, email: gelezen.pas.email ?? null, plan: abonnement.plan };
}

const KLANT_ID = /^cus_[A-Za-z0-9_]{3,64}$/;

/**
 * Over welk account gaat het? Een lid: altijd het eigen account. Een
 * beheerder: het gevraagde lid (?lid= of "klant" in het verzoek), of geen.
 */
export function doelKlant(sessie: AccountSessie, gevraagd?: string | null): string | null {
  if (!sessie.beheerder) return sessie.klant;
  const k = (gevraagd ?? "").trim();
  return KLANT_ID.test(k) ? k : null;
}
