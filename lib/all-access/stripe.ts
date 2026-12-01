/**
 * lib/all-access/stripe.ts  (alleen server)
 *
 * Stripe voor Reactly All Access: afrekenen (Checkout, abonnement), het
 * klantportaal (opzeggen, betaalmethode, facturen) en controleren of een
 * klant een lopend abonnement heeft.
 *
 * Nodig in de omgeving: STRIPE_SECRET_KEY, STRIPE_PRICE_MAAND en
 * STRIPE_PRICE_JAAR (prijs-ID's, price_…) en ALL_ACCESS_SECRET voor de pas.
 * Ontbreekt er iets, dan valt de site terug op "Vraag All Access aan".
 */

import Stripe from "stripe";

import type { Plan } from "./aanbod";
import { pasMogelijk } from "./pas";

let klant: Stripe | null = null;

export function stripe(): Stripe | null {
  const sleutel = process.env.STRIPE_SECRET_KEY;
  if (!sleutel) return null;
  klant ??= new Stripe(sleutel, { appInfo: { name: "Reactly All Access" } });
  return klant;
}

export function prijsId(plan: Plan): string | undefined {
  return plan === "jaar" ? process.env.STRIPE_PRICE_JAAR : process.env.STRIPE_PRICE_MAAND;
}

/** Kan er online worden afgerekend? */
export function betalenAan(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY && process.env.STRIPE_PRICE_MAAND && process.env.STRIPE_PRICE_JAAR && pasMogelijk());
}

export type Abonnement = {
  id: string;
  status: Stripe.Subscription.Status;
  plan: Plan;
  /** Einde van de lopende betaalde periode (unix, seconden). */
  tot: number;
  /** Opgezegd: loopt af aan het einde van de periode. */
  stopt: boolean;
};

/** Actief, proefperiode, of een mislukte betaling die Stripe nog opnieuw probeert. */
const LOPEND = new Set<Stripe.Subscription.Status>(["active", "trialing", "past_due"]);

export async function lopendAbonnement(klantId: string): Promise<Abonnement | null> {
  const s = stripe();
  if (!s) return null;
  const lijst = await s.subscriptions.list({ customer: klantId, status: "all", limit: 10 });
  const sub = lijst.data.find((x) => LOPEND.has(x.status));
  if (!sub) return null;
  const item = sub.items.data[0];
  return {
    id: sub.id,
    status: sub.status,
    plan: item?.price?.recurring?.interval === "year" ? "jaar" : "maand",
    tot: item?.current_period_end ?? Math.floor(Date.now() / 1000) + 24 * 60 * 60,
    stopt: Boolean(sub.cancel_at_period_end || sub.cancel_at),
  };
}

/** Zoek op e-mailadres een klant met een lopend abonnement. */
export async function klantMetAbonnement(email: string): Promise<{ klant: string; abonnement: Abonnement } | null> {
  const s = stripe();
  if (!s) return null;
  const klanten = await s.customers.list({ email, limit: 10 });
  for (const k of klanten.data) {
    const abonnement = await lopendAbonnement(k.id);
    if (abonnement) return { klant: k.id, abonnement };
  }
  return null;
}
