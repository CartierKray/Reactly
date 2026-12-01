/**
 * app/api/all-access/activeer/route.ts
 *
 * Hier komt de klant terug na betalen in Stripe Checkout. We halen de sessie
 * op, controleren dat het abonnement loopt en geven de pas uit als cookie.
 * Daarna door naar het accountoverzicht met een welkom.
 */

import { NextResponse, type NextRequest } from "next/server";

import { SPELING, maakPas } from "@/lib/all-access/pas";
import { lopendAbonnement, stripe } from "@/lib/all-access/stripe";
import { zetPasCookies } from "@/lib/all-access/toegang";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Een afrekensessie geldt een dag als sleutel tot de pas. */
const GELDIG = 24 * 60 * 60;

export async function GET(req: NextRequest) {
  const naar = (pad: string) => NextResponse.redirect(new URL(pad, req.url), 303);
  const id = req.nextUrl.searchParams.get("session_id");
  const s = stripe();
  if (!s || !id || !id.startsWith("cs_")) return naar("/componenten/all-access?fout=sessie");

  try {
    const sessie = await s.checkout.sessions.retrieve(id);
    const klant = typeof sessie.customer === "string" ? sessie.customer : sessie.customer?.id;
    const recent = sessie.created > Math.floor(Date.now() / 1000) - GELDIG;
    if (sessie.status !== "complete" || !klant || !recent || sessie.metadata?.product !== "reactly-all-access") {
      return naar("/componenten/all-access?fout=sessie");
    }
    const abonnement = await lopendAbonnement(klant);
    if (!abonnement) return naar("/componenten/all-access?fout=betaling");

    const tot = abonnement.tot + SPELING;
    const token = maakPas({ klant, email: sessie.customer_details?.email ?? undefined, plan: abonnement.plan, tot });
    if (!token) return naar("/componenten/all-access?fout=instelling");

    const res = naar("/componenten/all-access?welkom=1");
    zetPasCookies(res, token, tot);
    return res;
  } catch (e) {
    console.error("[all-access] activeren mislukt:", e instanceof Error ? e.message : e);
    return naar("/componenten/all-access?fout=sessie");
  }
}
