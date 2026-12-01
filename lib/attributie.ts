/**
 * lib/attributie.ts  (browser)
 *
 * Uit welke campagne komt een aanvraag? Bij binnenkomst bewaren we de
 * UTM-labels (utm_source, utm_medium, utm_campaign, utm_term, utm_content) en
 * de landingspagina voor deze sessie; die gaan mee in de aanvraag, zodat
 * sales en het dashboard zien welke advertentie de lead opleverde.
 *
 * Klik-ID's (gclid, gbraid, wbraid, fbclid, msclkid) zijn wél herleidbaar:
 * die bewaren en versturen we alleen met toestemming voor marketing.
 * Google Ads en Meta meten conversies daarnaast zelf, via hun tags (ook
 * alleen na toestemming).
 */

import { readConsent } from "@/lib/consent";

const SLEUTEL = "reactly-attributie";
const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const KLIK = ["gclid", "gbraid", "wbraid", "fbclid", "msclkid"] as const;

type Opgeslagen = Partial<Record<(typeof UTM)[number] | (typeof KLIK)[number], string>> & { landing?: string; t?: number };

/** Bij binnenkomst: bewaar de campagnegegevens uit de URL (de laatste campagne wint). */
export function legAttributieVast() {
  if (typeof window === "undefined") return;
  try {
    const q = new URLSearchParams(window.location.search);
    const marketing = readConsent()?.marketing === true;
    const data: Opgeslagen = {};
    for (const p of UTM) {
      const v = q.get(p);
      if (v) data[p] = v.slice(0, 120);
    }
    if (marketing) {
      for (const p of KLIK) {
        const v = q.get(p);
        if (v) data[p] = v.slice(0, 200);
      }
    }
    if (!Object.keys(data).length) return;
    sessionStorage.setItem(SLEUTEL, JSON.stringify({ ...data, landing: window.location.pathname, t: Date.now() }));
  } catch {
    /* privévenster of geblokkeerde opslag: dan zonder attributie */
  }
}

/** Voor in de aanvraag: hooguit vier korte regels. */
export function leesAttributie(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const a = JSON.parse(sessionStorage.getItem(SLEUTEL) ?? "null") as Opgeslagen | null;
    if (!a) return {};
    const uit: Record<string, string> = {};
    const campagne = [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(" / ");
    if (campagne) uit.Campagne = campagne;
    const advertentie = [a.utm_term && `zoekwoord: ${a.utm_term}`, a.utm_content && `advertentie: ${a.utm_content}`].filter(Boolean).join(" · ");
    if (advertentie) uit.Advertentie = advertentie;
    if (readConsent()?.marketing === true) {
      const klik = KLIK.filter((k) => a[k]).map((k) => `${k}=${a[k]}`).join(" ");
      if (klik) uit["Klik-ID"] = klik;
    }
    if (a.landing) uit.Landingspagina = a.landing;
    return uit;
  } catch {
    return {};
  }
}
