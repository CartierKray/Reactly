/**
 * lib/account/mail.ts  (alleen server)
 *
 * Meldingen bij berichten in het ledendashboard, via Resend:
 *  - een lid schrijft: mail naar Reactly (LEAD_TO_EMAIL, standaard
 *    cartierkray@gmail.com), met het lid als reply-to en een link naar de draad;
 *  - Reactly antwoordt: mail naar het lid met een link naar zijn berichten.
 * Zonder RESEND_API_KEY slaan we de mail over; het bericht staat dan wel in
 * de draad.
 */

import { AFZENDER } from "@/lib/beheer";
import { resend, resendConfigured } from "@/lib/resend-api";

import type { BerichtSoort } from "./opslag";

const ONDERWERP: Record<BerichtSoort, string> = {
  bericht: "Nieuw bericht",
  verzoek: "Componentverzoek",
  opzegging: "Opzegging",
  upgrade: "Overstap naar jaarlijks",
};

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function opmaak({ kop, tekst, link, knop }: { kop: string; tekst: string; link: string; knop: string }) {
  return `<!doctype html><html lang="nl"><body style="margin:0;background:#f4f4f5;font-family:Helvetica,Arial,sans-serif;color:#0a0a0a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#0a0a0a;border-radius:20px;padding:34px;color:#fff">
<tr><td style="font-size:24px;font-weight:700;font-style:italic">Reactly</td></tr>
<tr><td style="padding-top:4px;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:rgba(255,255,255,.6)">All Access</td></tr>
<tr><td style="padding-top:26px;font-size:19px;font-weight:600">${escape(kop)}</td></tr>
<tr><td style="padding-top:14px"><div style="background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:14px;padding:16px 18px;font-size:14px;line-height:1.6;color:rgba(255,255,255,.85);white-space:pre-wrap">${escape(tekst)}</div></td></tr>
<tr><td style="padding-top:24px"><a href="${link}" style="display:inline-block;background:#fff;color:#0a0a0a;text-decoration:none;font-weight:600;font-size:14px;padding:13px 22px;border-radius:999px">${escape(knop)}</a></td></tr>
</table></td></tr></table></body></html>`;
}

export async function meldBijReactly({ origin, klant, email, soort, tekst }: { origin: string; klant: string; email: string | null; soort: BerichtSoort; tekst: string }) {
  if (!resendConfigured()) return;
  const naar = (process.env.LEAD_TO_EMAIL ?? "cartierkray@gmail.com")
    .split(",")
    .map((e) => e.trim())
    .filter(Boolean);
  const link = `${origin}/account/berichten?lid=${encodeURIComponent(klant)}`;
  const kop = `${ONDERWERP[soort]} van ${email ?? "een All Access-lid"}`;
  await resend("/emails", {
    method: "POST",
    json: {
      from: AFZENDER(),
      to: naar,
      ...(email ? { reply_to: email } : {}),
      subject: `All Access: ${kop}`,
      html: opmaak({ kop, tekst, link, knop: "Open de draad" }),
      text: `${kop}\n\n${tekst}\n\nBeantwoorden: ${link}`,
    },
  });
}

export async function meldBijLid({ origin, email, tekst }: { origin: string; email: string; tekst: string }) {
  if (!resendConfigured()) return;
  const link = `${origin}/account/berichten`;
  await resend("/emails", {
    method: "POST",
    json: {
      from: AFZENDER(),
      to: [email],
      subject: "Nieuw bericht van Reactly",
      html: opmaak({ kop: "Reactly heeft je geantwoord", tekst, link, knop: "Bekijk in je dashboard" }),
      text: `Reactly heeft je geantwoord:\n\n${tekst}\n\nBekijk het in je dashboard: ${link}`,
    },
  });
}
