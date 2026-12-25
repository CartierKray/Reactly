/**
 * app/api/bibliotheek/code/[slug]/route.ts
 *
 * De broncode van een component (component, demo en CSS), ingekleurd. Alleen
 * met een geldige pas; een verlopen pas wordt hier bij Stripe vernieuwd als
 * het abonnement nog loopt.
 */

import { NextResponse, type NextRequest } from "next/server";

import { PAS_COOKIE } from "@/lib/all-access/pas";
import { SESSION_COOKIE, verifySession } from "@/lib/dashboard/auth";
import { toegangUitCookie, wisPasCookies, zetPasCookies } from "@/lib/all-access/toegang";
import { vindOnderdeel } from "@/lib/bibliotheek";
import { leesOnderdeel } from "@/lib/bibliotheek-bron";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const PRIVE = { "Cache-Control": "private, no-store" };

export async function GET(req: NextRequest, { params }: { params: { slug: string } }) {
  const onderdeel = vindOnderdeel(params.slug);
  if (!onderdeel) return NextResponse.json({ ok: false, message: "Onbekend component." }, { status: 404, headers: PRIVE });

  const toegang = await toegangUitCookie(req.cookies.get(PAS_COOKIE)?.value);
  // Beheerders (ingelogd op het dashboard) hebben altijd toegang.
  const beheerder = toegang.status !== "geldig" && (await verifySession(req.cookies.get(SESSION_COOKIE)?.value));
  if (toegang.status !== "geldig" && !beheerder) {
    const res = NextResponse.json({ ok: false, status: toegang.status }, { status: 401, headers: PRIVE });
    if (toegang.status === "verlopen") wisPasCookies(res);
    return res;
  }

  const code = await leesOnderdeel(onderdeel);
  const res = NextResponse.json({ ok: true, ...code }, { headers: PRIVE });
  if (toegang.status === "geldig" && toegang.nieuw) zetPasCookies(res, toegang.nieuw, toegang.pas.tot);
  return res;
}
