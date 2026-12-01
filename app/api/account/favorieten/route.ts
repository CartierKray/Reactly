/**
 * app/api/account/favorieten/route.ts
 *
 * Favoriete componenten van een lid aan- of uitzetten: POST { slug, aan }.
 * Bewaard bij de Stripe-klant, zodat ze op elk apparaat terugkomen. Een
 * beheerder zonder eigen abonnement krijgt 409: de browser bewaart ze dan zelf.
 */

import { NextResponse, type NextRequest } from "next/server";

import { wijzigOpslag } from "@/lib/account/opslag";
import { accountSessie, doelKlant } from "@/lib/account/sessie";
import { vindOnderdeel } from "@/lib/bibliotheek";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  const sessie = await accountSessie();
  if (!sessie) return NextResponse.json({ ok: false, message: "Log opnieuw in." }, { status: 401 });
  const body = (await req.json().catch(() => ({}))) as { slug?: unknown; aan?: unknown; klant?: unknown };
  const slug = String(body.slug ?? "");
  if (!vindOnderdeel(slug)) return NextResponse.json({ ok: false, message: "Onbekend component." }, { status: 400 });

  const klant = doelKlant(sessie, typeof body.klant === "string" ? body.klant : null);
  if (!klant) return NextResponse.json({ ok: false, lokaal: true, message: "Favorieten staan in deze browser." }, { status: 409 });

  try {
    const opslag = await wijzigOpslag(klant, (o) => ({
      favorieten: body.aan ? [...o.favorieten.filter((s) => s !== slug), slug] : o.favorieten.filter((s) => s !== slug),
    }));
    return NextResponse.json({ ok: true, favorieten: opslag.favorieten });
  } catch (e) {
    console.error("[account] favoriet mislukt:", e instanceof Error ? e.message : e);
    return NextResponse.json({ ok: false, message: "Opslaan lukte even niet." }, { status: 502 });
  }
}
