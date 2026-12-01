/**
 * app/api/account/abonnement/route.ts
 *
 * Het abonnement beheren vanuit het ledendashboard: POST { actie, reden?, klant? }
 *
 *  - "opzeggen":  stopt aan het einde van de betaalde periode (toegang blijft tot dan);
 *  - "hervatten": een opzegging intrekken, het abonnement loopt gewoon door;
 *  - "naar-jaar": overstappen van maandelijks naar jaarlijks. Stripe verrekent
 *                 de rest van de lopende maand; de overstap gaat pas door als de
 *                 betaling lukt (pending_if_incomplete).
 *
 * Een lid kan alleen zijn eigen abonnement wijzigen; een beheerder elk
 * abonnement. Na een wijziging krijgt het lid een verse pas (plan en datum).
 */

import { NextResponse, type NextRequest } from "next/server";

import { lidGegevens } from "@/lib/account/gegevens";
import { meldBijReactly } from "@/lib/account/mail";
import { MAX_TEKST, wijzigOpslag, type BerichtSoort } from "@/lib/account/opslag";
import { accountSessie, doelKlant } from "@/lib/account/sessie";
import { SPELING, maakPas } from "@/lib/all-access/pas";
import { lopendAbonnement, prijsId, stripe } from "@/lib/all-access/stripe";
import { zetPasCookies } from "@/lib/all-access/toegang";
import { clientIp, rateLimit } from "@/lib/leads/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Actie = "opzeggen" | "hervatten" | "naar-jaar";
const ACTIES: Actie[] = ["opzeggen", "hervatten", "naar-jaar"];
const fout = (status: number, message: string) => NextResponse.json({ ok: false, message }, { status });
const datum = (unix: number) => new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(unix * 1000));

export async function POST(req: NextRequest) {
  const sessie = await accountSessie();
  if (!sessie) return fout(401, "Log opnieuw in.");
  const limiet = rateLimit(`account-abonnement:${clientIp(req.headers)}`, 10, 10 * 60 * 1000);
  if (!limiet.allowed) return fout(429, "Even te veel wijzigingen. Probeer het over een paar minuten opnieuw.");

  const body = (await req.json().catch(() => ({}))) as { actie?: unknown; reden?: unknown; klant?: unknown };
  const actie = body.actie as Actie;
  if (!ACTIES.includes(actie)) return fout(400, "Onbekende actie.");
  const reden = String(body.reden ?? "").trim().slice(0, MAX_TEKST);

  const klant = doelKlant(sessie, typeof body.klant === "string" ? body.klant : null);
  if (!klant) return fout(400, "Kies eerst een lid.");
  const lid = await lidGegevens(klant).catch(() => null);
  if (!lid) return fout(404, "Dit account vonden we niet.");
  const a = lid.abonnement;
  if (!a) return fout(409, "Er loopt geen abonnement op dit account.");

  if (lid.lokaal) {
    return NextResponse.json({ ok: true, lokaal: true, message: "Lokale demo: in Stripe is niets gewijzigd." });
  }
  const s = stripe();
  if (!s) return fout(503, "Abonnementen beheren staat nog niet aan.");

  let melding = "";
  let soort: BerichtSoort | null = null;
  try {
    if (actie === "opzeggen") {
      if (a.stopt) return fout(409, `Je abonnement stopt al op ${datum(a.tot)}.`);
      await s.subscriptions.update(a.id, { cancel_at_period_end: true });
      melding = `Opgezegd. Je houdt toegang tot ${datum(a.tot)}.`;
      soort = "opzegging";
    } else if (actie === "hervatten") {
      if (!a.stopt) return fout(409, "Je abonnement loopt al gewoon door.");
      await s.subscriptions.update(a.id, { cancel_at_period_end: false });
      melding = `Fijn dat je blijft! Je abonnement verlengt op ${datum(a.tot)}.`;
    } else {
      const jaarPrijs = prijsId("jaar");
      if (a.plan === "jaar") return fout(409, "Je zit al op het jaarabonnement.");
      if (!jaarPrijs) return fout(503, "Het jaarabonnement staat nog niet aan.");
      if (a.stopt) await s.subscriptions.update(a.id, { cancel_at_period_end: false });
      await s.subscriptions.update(a.id, {
        items: [{ id: a.itemId, price: jaarPrijs }],
        proration_behavior: "always_invoice",
        payment_behavior: "pending_if_incomplete",
      });
      melding = "Je bent overgestapt op jaarlijks. De rest van deze maand is verrekend.";
      soort = "upgrade";
    }
  } catch (e) {
    console.error(`[account] ${actie} mislukt:`, e instanceof Error ? e.message : e);
    return fout(502, actie === "naar-jaar" ? "De overstap lukte niet: controleer je betaalmethode in het klantportaal." : "Dat lukte even niet. Probeer het opnieuw.");
  }

  // Opzeggen en overstappen komen ook in de draad (met de reden), zodat Reactly kan reageren.
  if (soort && !sessie.beheerder) {
    const tekst =
      soort === "opzegging"
        ? `Ik heb mijn abonnement opgezegd (loopt tot ${datum(a.tot)}).${reden ? `\n\nReden: ${reden}` : ""}`
        : "Ik ben overgestapt van maandelijks naar jaarlijks.";
    await wijzigOpslag(klant, (o) => ({ berichten: [...o.berichten, { van: "lid", t: Math.floor(Date.now() / 1000), tekst, soort: soort! }] })).catch(() => undefined);
    await meldBijReactly({ origin: req.nextUrl.origin, klant, email: lid.email, soort, tekst }).catch(() => undefined);
  }

  const res = NextResponse.json({ ok: true, message: melding });
  // Een verse pas voor het lid zelf (plan en einddatum kunnen veranderd zijn).
  if (!sessie.beheerder) {
    const nieuw = await lopendAbonnement(klant).catch(() => null);
    if (nieuw) {
      const tot = nieuw.tot + SPELING;
      const token = maakPas({ klant, email: lid.email ?? sessie.email ?? undefined, plan: nieuw.plan, tot });
      if (token) zetPasCookies(res, token, tot);
    }
  }
  return res;
}
