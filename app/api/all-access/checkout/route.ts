/**
 * app/api/all-access/checkout/route.ts
 *
 * Start het afrekenen van Reactly All Access in Stripe Checkout, als
 * abonnement per maand of per jaar. Na betalen stuurt Stripe de klant naar
 * /api/all-access/activeer, dat de pas uitgeeft.
 */

import { NextResponse, type NextRequest } from "next/server";

import type { Plan } from "@/lib/all-access/aanbod";
import { betalenAan, prijsId, stripe } from "@/lib/all-access/stripe";
import { clientIp, rateLimit } from "@/lib/leads/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const limiet = rateLimit(`all-access-checkout:${clientIp(req.headers)}`, 10, 10 * 60 * 1000);
  if (!limiet.allowed) {
    return NextResponse.json({ ok: false, message: "Even te veel pogingen. Probeer het zo opnieuw." }, { status: 429 });
  }

  const body = (await req.json().catch(() => ({}))) as { plan?: string };
  const plan: Plan = body.plan === "jaar" ? "jaar" : "maand";
  const s = stripe();
  const prijs = prijsId(plan);
  if (!betalenAan() || !s || !prijs) {
    return NextResponse.json({ ok: false, message: "Online afrekenen staat nog niet aan. Vraag All Access aan via het contactformulier." }, { status: 503 });
  }

  const origin = req.nextUrl.origin;
  try {
    const sessie = await s.checkout.sessions.create({
      mode: "subscription",
      line_items: [{ price: prijs, quantity: 1 }],
      success_url: `${origin}/api/all-access/activeer?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/componenten?betaling=geannuleerd#all-access`,
      allow_promotion_codes: true,
      billing_address_collection: "required",
      tax_id_collection: { enabled: true },
      locale: "nl",
      metadata: { product: "reactly-all-access", plan },
      subscription_data: { metadata: { product: "reactly-all-access", plan } },
      custom_text: {
        submit: {
          message: "Je krijgt direct toegang tot alle code. Opzeggen kan altijd via je account; je houdt toegang tot het einde van de betaalde periode.",
        },
      },
    });
    if (!sessie.url) throw new Error("Stripe gaf geen afrekenlink terug");
    return NextResponse.json({ ok: true, url: sessie.url });
  } catch (e) {
    console.error("[all-access] afrekenen mislukt:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, message: "Afrekenen lukte even niet. Probeer het opnieuw of neem contact op." }, { status: 502 });
  }
}
