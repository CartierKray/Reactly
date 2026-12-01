/**
 * app/api/all-access/dev/route.ts
 *
 * Alleen lokaal (next dev): geeft dit apparaat een testpas, zodat je de
 * ontgrendelde bibliotheek en het ledendashboard kunt bekijken zonder Stripe.
 * ?beheer=1 geeft een beheerderspas, ?uit=1 haalt de pas weer weg. Online
 * bestaat deze route niet (404).
 */

import { NextResponse, type NextRequest } from "next/server";

import { maakPas } from "@/lib/all-access/pas";
import { wisPasCookies, zetPasCookies } from "@/lib/all-access/toegang";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (process.env.NODE_ENV !== "development") return new NextResponse(null, { status: 404 });

  const res = NextResponse.redirect(new URL(req.nextUrl.searchParams.get("uit") ? "/componenten/all-access" : "/account", req.url), 303);
  if (req.nextUrl.searchParams.get("uit")) {
    wisPasCookies(res);
    return res;
  }
  const tot = Math.floor(Date.now() / 1000) + 7 * 24 * 60 * 60;
  const token = req.nextUrl.searchParams.get("beheer")
    ? maakPas({ klant: "beheer:cartierkray@gmail.com", email: "cartierkray@gmail.com", plan: "jaar", tot })
    : maakPas({ klant: "cus_lokaal_test", email: "test@reactly.local", plan: "maand", tot });
  if (token) zetPasCookies(res, token, tot);
  return res;
}
