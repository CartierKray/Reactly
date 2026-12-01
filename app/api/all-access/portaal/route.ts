/**
 * app/api/all-access/portaal/route.ts
 *
 * Opent het Stripe-klantportaal voor de klant van de pas: abonnement
 * opzeggen of wijzigen, betaalmethode en facturen. Werkt ook met een
 * verlopen pas, zodat je altijd bij je facturen kunt.
 */

import { NextResponse, type NextRequest } from "next/server";

import { PAS_COOKIE, leesPas } from "@/lib/all-access/pas";
import { stripe } from "@/lib/all-access/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const gelezen = leesPas(req.cookies.get(PAS_COOKIE)?.value);
  const s = stripe();
  if (!gelezen) return NextResponse.json({ ok: false, message: "Log eerst in met je All Access-pas." }, { status: 401 });
  if (!s) return NextResponse.json({ ok: false, message: "Het klantportaal staat nog niet aan." }, { status: 503 });

  try {
    const sessie = await s.billingPortal.sessions.create({
      customer: gelezen.pas.klant,
      return_url: `${req.nextUrl.origin}/componenten/all-access`,
      locale: "nl",
    });
    return NextResponse.json({ ok: true, url: sessie.url });
  } catch (e) {
    console.error("[all-access] portaal mislukt:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, message: "Het klantportaal opende even niet. Probeer het opnieuw." }, { status: 502 });
  }
}
