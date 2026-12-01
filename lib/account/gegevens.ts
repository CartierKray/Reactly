/**
 * lib/account/gegevens.ts  (alleen server)
 *
 * Alles wat het ledendashboard over één lid laat zien (Stripe-klant,
 * abonnement met prijs, facturen en de opslag uit de metadata) en, voor
 * beheerders, de lijst met alle leden.
 */

import type Stripe from "stripe";

import type { Plan } from "@/lib/all-access/aanbod";
import { stripe } from "@/lib/all-access/stripe";

import { leesMeta, leesOpslag, lokaleOpslag, ongelezen, type Opslag } from "./opslag";

export type AbonnementInfo = {
  id: string;
  itemId: string;
  status: Stripe.Subscription.Status;
  plan: Plan;
  /** Bedrag per periode in euro (incl. btw zoals in Stripe ingesteld). */
  bedrag: number | null;
  /** Einde van de lopende periode (unix, seconden). */
  tot: number;
  /** Opgezegd: stopt aan het einde van de periode. */
  stopt: boolean;
  sinds: number;
};

export type Factuur = { id: string; nummer: string | null; datum: number; bedrag: number; status: string | null; url: string | null; pdf: string | null };

export type LidGegevens = {
  klant: string;
  email: string | null;
  naam: string | null;
  sinds: number | null;
  abonnement: AbonnementInfo | null;
  /** Ook afgelopen abonnementen tellen mee voor "opnieuw lid worden". */
  eerderLid: boolean;
  facturen: Factuur[];
  opslag: Opslag;
  /** Stripe ontbreekt (alleen lokaal): demo-gegevens. */
  lokaal: boolean;
};

const ACTIEF = new Set<Stripe.Subscription.Status>(["active", "trialing", "past_due", "unpaid", "incomplete"]);

function naarAbonnement(sub: Stripe.Subscription): AbonnementInfo {
  const item = sub.items.data[0];
  const prijs = item?.price;
  return {
    id: sub.id,
    itemId: item?.id ?? "",
    status: sub.status,
    plan: prijs?.recurring?.interval === "year" ? "jaar" : "maand",
    bedrag: typeof prijs?.unit_amount === "number" ? prijs.unit_amount / 100 : null,
    tot: item?.current_period_end ?? sub.billing_cycle_anchor,
    stopt: Boolean(sub.cancel_at_period_end || sub.cancel_at),
    sinds: sub.start_date,
  };
}

export async function lidGegevens(klant: string): Promise<LidGegevens | null> {
  const s = stripe();
  if (!s) {
    if (!lokaleOpslag()) return null;
    const nu = Math.floor(Date.now() / 1000);
    const meta = await leesMeta(klant);
    return {
      klant,
      email: "test@reactly.local",
      naam: "Testlid",
      sinds: nu - 40 * 24 * 60 * 60,
      abonnement: {
        id: "sub_lokaal",
        itemId: "si_lokaal",
        status: "active",
        plan: "maand",
        bedrag: 49,
        tot: nu + 12 * 24 * 60 * 60,
        stopt: false,
        sinds: nu - 40 * 24 * 60 * 60,
      },
      eerderLid: true,
      facturen: [
        { id: "in_1", nummer: "RA-0002", datum: nu - 18 * 24 * 60 * 60, bedrag: 49, status: "paid", url: null, pdf: null },
        { id: "in_0", nummer: "RA-0001", datum: nu - 48 * 24 * 60 * 60, bedrag: 49, status: "paid", url: null, pdf: null },
      ],
      opslag: leesOpslag(meta),
      lokaal: true,
    };
  }

  const k = await s.customers.retrieve(klant).catch(() => null);
  if (!k || ("deleted" in k && k.deleted)) return null;
  const klantObj = k as Stripe.Customer;

  const [subs, facturen] = await Promise.all([
    s.subscriptions.list({ customer: klant, status: "all", limit: 10 }),
    s.invoices.list({ customer: klant, limit: 8 }).catch(() => null),
  ]);
  const lopend = subs.data.find((x) => ACTIEF.has(x.status));

  return {
    klant,
    email: klantObj.email ?? null,
    naam: klantObj.name ?? null,
    sinds: klantObj.created ?? null,
    abonnement: lopend ? naarAbonnement(lopend) : null,
    eerderLid: subs.data.length > 0,
    facturen: (facturen?.data ?? [])
      .filter((f) => f.status !== "draft")
      .map((f) => ({
        id: f.id ?? "",
        nummer: f.number ?? null,
        datum: f.created,
        bedrag: (f.amount_paid || f.amount_due || 0) / 100,
        status: f.status ?? null,
        url: f.hosted_invoice_url ?? null,
        pdf: f.invoice_pdf ?? null,
      })),
    opslag: leesOpslag(klantObj.metadata),
    lokaal: false,
  };
}

/* ── Leden (alleen beheerders) ─────────────────────────────────────────── */

export type LidRij = {
  klant: string;
  email: string | null;
  naam: string | null;
  plan: Plan;
  status: Stripe.Subscription.Status;
  bedrag: number | null;
  tot: number;
  stopt: boolean;
  sinds: number;
  ongelezen: number;
  laatsteBericht: number | null;
};

export async function ledenLijst(): Promise<{ leden: LidRij[]; lokaal: boolean } | null> {
  const s = stripe();
  if (!s) {
    if (!lokaleOpslag()) return null;
    const lid = await lidGegevens("cus_lokaal_test");
    if (!lid?.abonnement) return { leden: [], lokaal: true };
    return {
      lokaal: true,
      leden: [
        {
          klant: lid.klant,
          email: lid.email,
          naam: lid.naam,
          plan: lid.abonnement.plan,
          status: lid.abonnement.status,
          bedrag: lid.abonnement.bedrag,
          tot: lid.abonnement.tot,
          stopt: lid.abonnement.stopt,
          sinds: lid.abonnement.sinds,
          ongelezen: ongelezen(lid.opslag, "reactly"),
          laatsteBericht: lid.opslag.berichten.at(-1)?.t ?? null,
        },
      ],
    };
  }

  const rijen: LidRij[] = [];
  const gezien = new Set<string>();
  for await (const sub of s.subscriptions.list({ status: "all", limit: 100, expand: ["data.customer"] })) {
    const klant = sub.customer as Stripe.Customer | Stripe.DeletedCustomer | string;
    if (typeof klant === "string" || ("deleted" in klant && klant.deleted)) continue;
    const c = klant as Stripe.Customer;
    if (gezien.has(c.id)) continue;
    gezien.add(c.id);
    const a = naarAbonnement(sub);
    const opslag = leesOpslag(c.metadata);
    rijen.push({
      klant: c.id,
      email: c.email ?? null,
      naam: c.name ?? null,
      plan: a.plan,
      status: sub.status,
      bedrag: a.bedrag,
      tot: a.tot,
      stopt: a.stopt,
      sinds: a.sinds,
      ongelezen: ongelezen(opslag, "reactly"),
      laatsteBericht: opslag.berichten.at(-1)?.t ?? null,
    });
    if (rijen.length >= 500) break;
  }
  return { leden: rijen, lokaal: false };
}
