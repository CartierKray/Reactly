/**
 * app/api/beheer/inloglink/route.ts
 *
 * Inloggen als beheerder zonder wachtwoord (lib/beheer.ts):
 *
 *  - POST { email }: is het een beheerdersadres, dan mailen we (via Resend) een
 *    inloglink die een kwartier geldig is. Het antwoord is altijd hetzelfde;
 *  - GET ?token=…: de link uit de mail. Geeft de dashboardsessie, en daarmee
 *    ook toegang tot alle code van Reactly All Access.
 *
 * Bewust buiten /api/dashboard, zodat de middleware hem niet afschermt.
 */

import { NextResponse, type NextRequest } from "next/server";

import { LID_COOKIE } from "@/lib/all-access/aanbod";
import { isBeheerder, mailInloglink } from "@/lib/beheer";
import { SESSION_COOKIE, SESSION_MAX_AGE, createLoginToken, createSession, dashboardIngesteld, verifyLoginToken } from "@/lib/dashboard/auth";
import { clientIp, rateLimit } from "@/lib/leads/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZELFDE_ANTWOORD = { ok: true, message: "Is dit een beheerdersadres, dan staat de inloglink binnen een minuut in je mail." };

export async function POST(req: NextRequest) {
  const limiet = rateLimit(`beheer-inloglink:${clientIp(req.headers)}`, 5, 15 * 60 * 1000);
  if (!limiet.allowed) return NextResponse.json({ ok: false, message: "Even te veel pogingen. Probeer het over een kwartier opnieuw." }, { status: 429 });

  const body = (await req.json().catch(() => ({}))) as { email?: string };
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!EMAIL.test(email) || email.length > 200) return NextResponse.json({ ok: false, message: "Vul een geldig e-mailadres in." }, { status: 400 });
  if (!dashboardIngesteld() || !process.env.RESEND_API_KEY) {
    return NextResponse.json({ ok: false, message: "Inloggen per mail staat nog niet aan. Log in met het wachtwoord." }, { status: 503 });
  }

  if (isBeheerder(email)) {
    try {
      const token = await createLoginToken(email);
      await mailInloglink({
        aan: email,
        link: `${req.nextUrl.origin}/api/beheer/inloglink?token=${encodeURIComponent(token)}`,
        titel: "Je inloglink voor Reactly",
        uitleg: "Klik op de knop om in te loggen op het dashboard en op Reactly All Access. De link is een kwartier geldig.",
        knop: "Log in",
      });
    } catch (e) {
      console.error("[beheer] inloglink mislukt:", e instanceof Error ? e.message : e);
    }
  }
  return NextResponse.json(ZELFDE_ANTWOORD);
}

export async function GET(req: NextRequest) {
  const naar = (pad: string) => NextResponse.redirect(new URL(pad, req.url), 303);
  const email = await verifyLoginToken(req.nextUrl.searchParams.get("token"));
  if (!email || !isBeheerder(email)) return naar("/dashboard/login?fout=link");

  const res = naar("/dashboard");
  const veilig = process.env.NODE_ENV === "production";
  res.cookies.set(SESSION_COOKIE, await createSession(), { httpOnly: true, secure: veilig, sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE });
  // Hint voor de bibliotheek: haal de code op (de server controleert de sessie).
  res.cookies.set(LID_COOKIE, "1", { secure: veilig, sameSite: "lax", path: "/", maxAge: SESSION_MAX_AGE });
  return res;
}
