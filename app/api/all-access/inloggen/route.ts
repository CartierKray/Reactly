/**
 * app/api/all-access/inloggen/route.ts
 *
 * Inloggen op een ander apparaat, zonder wachtwoord:
 *
 *  - POST { email }: hoort er een lopend abonnement bij dit adres, dan mailen
 *    we (via Resend) een inloglink die een kwartier geldig is. Het antwoord is
 *    altijd hetzelfde, zodat niemand kan uitzoeken wie er lid is;
 *  - GET ?token=…: de link uit de mail. Klopt hij en loopt het abonnement nog,
 *    dan krijgt dit apparaat de pas.
 */

import { NextResponse, type NextRequest } from "next/server";

import { SPELING, maakInlogToken, maakPas, leesInlogToken, pasMogelijk } from "@/lib/all-access/pas";
import { betalenAan, klantMetAbonnement, lopendAbonnement } from "@/lib/all-access/stripe";
import { BEHEER_DUUR, zetPasCookies } from "@/lib/all-access/toegang";
import { isBeheerder } from "@/lib/beheer";
import { clientIp, rateLimit } from "@/lib/leads/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZELFDE_ANTWOORD = { ok: true, message: "Hoort er een All Access-abonnement bij dit adres, dan staat de inloglink binnen een minuut in je mail." };

export async function POST(req: NextRequest) {
  const limiet = rateLimit(`all-access-inloggen:${clientIp(req.headers)}`, 5, 15 * 60 * 1000);
  if (!limiet.allowed) return NextResponse.json({ ok: false, message: "Even te veel pogingen. Probeer het over een kwartier opnieuw." }, { status: 429 });

  const body = (await req.json().catch(() => ({}))) as { email?: string };
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 200) return NextResponse.json({ ok: false, message: "Vul een geldig e-mailadres in." }, { status: 400 });
  const beheerder = isBeheerder(email);
  if (!process.env.RESEND_API_KEY || !pasMogelijk()) {
    return NextResponse.json({ ok: false, message: "Inloggen per mail staat nog niet aan. Neem contact met ons op." }, { status: 503 });
  }

  try {
    // Beheerders krijgen altijd een link (geen abonnement nodig); klanten alleen met een lopend abonnement.
    const gevonden = beheerder ? { klant: `beheer:${email}` } : betalenAan() ? await klantMetAbonnement(email) : null;
    if (gevonden) {
      const token = maakInlogToken(gevonden.klant, email);
      if (token) await mailInloglink(email, `${req.nextUrl.origin}/api/all-access/inloggen?token=${encodeURIComponent(token)}`);
    }
  } catch (e) {
    console.error("[all-access] inloglink mislukt:", e instanceof Error ? e.message : e);
  }
  return NextResponse.json(ZELFDE_ANTWOORD);
}

export async function GET(req: NextRequest) {
  const naar = (pad: string) => NextResponse.redirect(new URL(pad, req.url), 303);
  const inlog = leesInlogToken(req.nextUrl.searchParams.get("token"));
  if (!inlog) return naar("/componenten/all-access?fout=link");

  // Beheerder: een pas van een jaar, zonder Stripe.
  if (inlog.klant.startsWith("beheer:")) {
    if (!isBeheerder(inlog.email)) return naar("/componenten/all-access?fout=link");
    const tot = Math.floor(Date.now() / 1000) + BEHEER_DUUR;
    const token = maakPas({ klant: inlog.klant, email: inlog.email, plan: "jaar", tot });
    if (!token) return naar("/componenten/all-access?fout=instelling");
    const res = naar("/componenten/all-access?welkom=terug");
    zetPasCookies(res, token, tot);
    return res;
  }

  const abonnement = await lopendAbonnement(inlog.klant).catch(() => null);
  if (!abonnement) return naar("/componenten/all-access?fout=abonnement");

  const tot = abonnement.tot + SPELING;
  const token = maakPas({ klant: inlog.klant, email: inlog.email, plan: abonnement.plan, tot });
  if (!token) return naar("/componenten/all-access?fout=instelling");
  const res = naar("/componenten/all-access?welkom=terug");
  zetPasCookies(res, token, tot);
  return res;
}

async function mailInloglink(aan: string, link: string) {
  const van = process.env.ALL_ACCESS_FROM_EMAIL ?? process.env.LEAD_FROM_EMAIL ?? "Reactly <info@reactly.nl>";
  const html = `<!doctype html><html lang="nl"><body style="margin:0;background:#f4f4f5;font-family:Helvetica,Arial,sans-serif;color:#0a0a0a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#0a0a0a;border-radius:20px;padding:36px;color:#fff">
<tr><td style="font-size:26px;font-weight:700;font-style:italic">Reactly</td></tr>
<tr><td style="padding-top:4px;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:rgba(255,255,255,.6)">All Access</td></tr>
<tr><td style="padding-top:28px;font-size:20px;font-weight:600">Je inloglink</td></tr>
<tr><td style="padding-top:10px;font-size:14px;line-height:1.6;color:rgba(255,255,255,.7)">Klik op de knop om op dit apparaat in te loggen. De link is een kwartier geldig en werkt alleen voor jou.</td></tr>
<tr><td style="padding-top:26px"><a href="${link}" style="display:inline-block;background:#fff;color:#0a0a0a;text-decoration:none;font-weight:600;font-size:14px;padding:13px 22px;border-radius:999px">Log in op All Access</a></td></tr>
<tr><td style="padding-top:26px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.45)">Heb je dit niet aangevraagd? Dan kun je deze mail negeren.</td></tr>
</table></td></tr></table></body></html>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: van,
      to: [aan],
      subject: "Je inloglink voor Reactly All Access",
      html,
      text: `Log in op Reactly All Access met deze link (een kwartier geldig): ${link}`,
    }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Resend gaf ${res.status}`);
}
