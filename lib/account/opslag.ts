/**
 * lib/account/opslag.ts  (alleen server)
 *
 * Wat het ledendashboard per lid bewaart, zonder eigen database: in de
 * metadata van de Stripe-klant. Stripe is al de bron van waarheid voor het
 * abonnement, dus het account blijft op één plek.
 *
 *  - berichten met Reactly (de draad), als JSON verdeeld over vaste sleutels
 *    (Stripe staat 500 tekens per waarde en 50 sleutels toe);
 *  - favoriete componenten;
 *  - wanneer het lid en Reactly de draad voor het laatst lazen.
 *
 * Lokaal zonder Stripe (next dev) staat alles in het geheugen van de server,
 * zodat je het dashboard kunt proberen met de testpas.
 */

import { stripe } from "@/lib/all-access/stripe";

export type Afzender = "lid" | "reactly";
export type BerichtSoort = "bericht" | "verzoek" | "opzegging" | "upgrade";

export type Bericht = {
  van: Afzender;
  /** Unix-tijd in seconden. */
  t: number;
  tekst: string;
  soort?: BerichtSoort;
};

export type Opslag = {
  berichten: Bericht[];
  favorieten: string[];
  gelezen: { lid: number; reactly: number };
};

const BERICHT_SLEUTELS = 20;
const FAVORIET_SLEUTELS = 3;
const PER_SLEUTEL = 500;
export const MAX_TEKST = 1500;

const b = (i: number) => `rd_b${i}`;
const f = (i: number) => `rd_f${i}`;

/** JSON in puur ASCII (\uXXXX), zodat we veilig per 500 tekens kunnen knippen. */
const ascii = (s: string) => s.replace(/[\u007f-￿]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, "0")}`);

function knip(tekst: string, aantal: number, sleutel: (i: number) => string): Record<string, string> {
  const uit: Record<string, string> = {};
  for (let i = 0; i < aantal; i++) uit[sleutel(i)] = tekst.slice(i * PER_SLEUTEL, (i + 1) * PER_SLEUTEL);
  return uit;
}

function plak(meta: Record<string, string>, aantal: number, sleutel: (i: number) => string): string {
  let s = "";
  for (let i = 0; i < aantal; i++) s += meta[sleutel(i)] ?? "";
  return s;
}

export function leesOpslag(meta: Record<string, string> | null | undefined): Opslag {
  const m = meta ?? {};
  let berichten: Bericht[] = [];
  try {
    const ruw = plak(m, BERICHT_SLEUTELS, b);
    if (ruw) berichten = (JSON.parse(ruw) as Bericht[]).filter((x) => x && typeof x.tekst === "string" && (x.van === "lid" || x.van === "reactly"));
  } catch {
    berichten = [];
  }
  const favorieten = plak(m, FAVORIET_SLEUTELS, f)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return {
    berichten,
    favorieten: [...new Set(favorieten)],
    gelezen: { lid: Number(m.rd_gelezen_lid) || 0, reactly: Number(m.rd_gelezen_reactly) || 0 },
  };
}

/** Van opslag naar metadata; de oudste berichten vallen af als het niet past. */
export function naarMetadata(o: Partial<Opslag>): Record<string, string> {
  const uit: Record<string, string> = {};
  if (o.berichten) {
    let lijst = o.berichten.slice(-60);
    let json = ascii(JSON.stringify(lijst));
    while (json.length > BERICHT_SLEUTELS * PER_SLEUTEL && lijst.length > 1) {
      lijst = lijst.slice(1);
      json = ascii(JSON.stringify(lijst));
    }
    Object.assign(uit, knip(lijst.length ? json : "", BERICHT_SLEUTELS, b));
  }
  if (o.favorieten) Object.assign(uit, knip([...new Set(o.favorieten)].join(",").slice(0, FAVORIET_SLEUTELS * PER_SLEUTEL), FAVORIET_SLEUTELS, f));
  if (o.gelezen) {
    uit.rd_gelezen_lid = String(o.gelezen.lid || "");
    uit.rd_gelezen_reactly = String(o.gelezen.reactly || "");
  }
  return uit;
}

/* ── Lokaal geheugen (alleen next dev, zonder Stripe) ─────────────────────── */

// Op globalThis, zodat het geheugen een hot reload in next dev overleeft.
const g = globalThis as typeof globalThis & { __reactlyAccount?: Map<string, Record<string, string>> };
const lokaal = (g.__reactlyAccount ??= new Map<string, Record<string, string>>());
export const lokaleOpslag = () => !stripe() && process.env.NODE_ENV === "development";

/** De metadata van een klant, of null als die klant (nog) niet bestaat. */
export async function leesMeta(klant: string): Promise<Record<string, string> | null> {
  const s = stripe();
  if (!s) return lokaleOpslag() ? (lokaal.get(klant) ?? {}) : null;
  const k = await s.customers.retrieve(klant);
  if ("deleted" in k && k.deleted) return null;
  return (k as { metadata?: Record<string, string> }).metadata ?? {};
}

export async function schrijfMeta(klant: string, patch: Record<string, string>): Promise<void> {
  const s = stripe();
  if (!s) {
    if (!lokaleOpslag()) throw new Error("Stripe is niet ingesteld");
    const huidig = { ...(lokaal.get(klant) ?? {}), ...patch };
    for (const [k, v] of Object.entries(huidig)) if (v === "") delete huidig[k];
    lokaal.set(klant, huidig);
    return;
  }
  await s.customers.update(klant, { metadata: patch });
}

/** Lees, pas aan en schrijf terug (laatste schrijver wint; prima voor één lid en één team). */
export async function wijzigOpslag(klant: string, wijzig: (o: Opslag) => Partial<Opslag>): Promise<Opslag> {
  const meta = await leesMeta(klant);
  if (meta === null) throw new Error("Klant niet gevonden");
  const huidig = leesOpslag(meta);
  const deel = wijzig(huidig);
  await schrijfMeta(klant, naarMetadata(deel));
  return { ...huidig, ...deel };
}

/** Ongelezen voor deze kant: berichten van de ander, nieuwer dan het laatste lezen. */
export function ongelezen(o: Opslag, voor: Afzender): number {
  const sinds = voor === "lid" ? o.gelezen.lid : o.gelezen.reactly;
  return o.berichten.filter((x) => x.van !== voor && x.t > sinds).length;
}
