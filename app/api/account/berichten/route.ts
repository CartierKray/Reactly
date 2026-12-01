/**
 * app/api/account/berichten/route.ts
 *
 * De draad tussen een All Access-lid en Reactly (opgeslagen in de metadata
 * van de Stripe-klant, zie lib/account/opslag.ts):
 *  - GET    ?lid=…              de draad (voor verversen);
 *  - POST   { tekst, soort? }   een bericht sturen (lid of, als beheerder, Reactly)
 *                               met een mailmelding naar de andere kant;
 *  - PATCH  {}                  gelezen tot nu.
 * Een lid komt alleen bij zijn eigen draad; een beheerder kiest het lid met
 * "klant" (POST/PATCH) of ?lid= (GET).
 */

import { NextResponse, type NextRequest } from "next/server";

import { lidGegevens } from "@/lib/account/gegevens";
import { meldBijLid, meldBijReactly } from "@/lib/account/mail";
import { MAX_TEKST, ongelezen, wijzigOpslag, type Bericht, type BerichtSoort } from "@/lib/account/opslag";
import { accountSessie, doelKlant } from "@/lib/account/sessie";
import { clientIp, rateLimit } from "@/lib/leads/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SOORTEN: BerichtSoort[] = ["bericht", "verzoek", "opzegging", "upgrade"];
const nu = () => Math.floor(Date.now() / 1000);
const fout = (status: number, message: string) => NextResponse.json({ ok: false, message }, { status });

export async function GET(req: NextRequest) {
  const sessie = await accountSessie();
  if (!sessie) return fout(401, "Log opnieuw in.");
  const klant = doelKlant(sessie, req.nextUrl.searchParams.get("lid"));
  if (!klant) return fout(400, "Kies eerst een lid.");
  const lid = await lidGegevens(klant).catch(() => null);
  if (!lid) return fout(404, "Dit account vonden we niet.");
  const kant = sessie.beheerder ? "reactly" : "lid";
  return NextResponse.json({ ok: true, berichten: lid.opslag.berichten, ongelezen: ongelezen(lid.opslag, kant) });
}

export async function POST(req: NextRequest) {
  const sessie = await accountSessie();
  if (!sessie) return fout(401, "Log opnieuw in.");
  const limiet = rateLimit(`account-bericht:${clientIp(req.headers)}`, 20, 10 * 60 * 1000);
  if (!limiet.allowed) return fout(429, "Even rustig aan: probeer het over een paar minuten opnieuw.");

  const body = (await req.json().catch(() => ({}))) as { tekst?: unknown; soort?: unknown; klant?: unknown };
  const tekst = String(body.tekst ?? "").replace(/\r\n/g, "\n").trim();
  const soort = SOORTEN.includes(body.soort as BerichtSoort) ? (body.soort as BerichtSoort) : "bericht";
  if (tekst.length < 2) return fout(400, "Schrijf eerst een bericht.");
  if (tekst.length > MAX_TEKST) return fout(400, `Houd het onder de ${MAX_TEKST} tekens.`);

  const klant = doelKlant(sessie, typeof body.klant === "string" ? body.klant : null);
  if (!klant) return fout(400, sessie.beheerder ? "Kies eerst een lid." : "Geen account gevonden.");
  const lid = await lidGegevens(klant).catch(() => null);
  if (!lid) return fout(404, "Dit account vonden we niet.");

  const van = sessie.beheerder ? "reactly" : "lid";
  const bericht: Bericht = { van, t: nu(), tekst, ...(soort !== "bericht" ? { soort } : {}) };
  try {
    const opslag = await wijzigOpslag(klant, (o) => ({
      berichten: [...o.berichten, bericht],
      gelezen: { ...o.gelezen, [van]: bericht.t },
    }));

    // Lokaal (testpas, geen Stripe) sturen we nooit echte mail.
    if (!lid.lokaal) {
      const origin = req.nextUrl.origin;
      const melding =
        van === "lid"
          ? meldBijReactly({ origin, klant, email: lid.email, soort, tekst })
          : lid.email
            ? meldBijLid({ origin, email: lid.email, tekst })
            : Promise.resolve();
      await melding.catch((e) => console.error("[account] melding mislukt:", e instanceof Error ? e.message : e));
    }
    return NextResponse.json({ ok: true, berichten: opslag.berichten });
  } catch (e) {
    console.error("[account] bericht opslaan mislukt:", e instanceof Error ? e.message : e);
    return fout(502, "Je bericht kwam niet aan. Probeer het opnieuw of mail ons.");
  }
}

export async function PATCH(req: NextRequest) {
  const sessie = await accountSessie();
  if (!sessie) return fout(401, "Log opnieuw in.");
  const body = (await req.json().catch(() => ({}))) as { klant?: unknown };
  const klant = doelKlant(sessie, typeof body.klant === "string" ? body.klant : null);
  if (!klant) return fout(400, "Kies eerst een lid.");
  const kant = sessie.beheerder ? "reactly" : "lid";
  try {
    await wijzigOpslag(klant, (o) => (o.berichten.some((x) => x.van !== kant && x.t > o.gelezen[kant]) ? { gelezen: { ...o.gelezen, [kant]: nu() } } : {}));
    return NextResponse.json({ ok: true });
  } catch {
    return fout(502, "Kon de draad niet bijwerken.");
  }
}
