/**
 * lib/beheer.ts  (alleen server)
 *
 * Beheerders van Reactly: volledige toegang tot het dashboard en tot alle
 * code van Reactly All Access, zonder abonnement. Standaard
 * cartierkray@gmail.com; meer adressen via ADMIN_EMAILS (komma's ertussen).
 *
 * Een beheerder logt in op het dashboard met het wachtwoord of met een
 * inloglink per mail (/api/beheer/inloglink). Wie in het dashboard is
 * ingelogd, heeft ook All Access.
 */

const STANDAARD = ["cartierkray@gmail.com"];

export function beheerders(): string[] {
  const extra = (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return [...new Set([...STANDAARD, ...extra])];
}

export function isBeheerder(email: string | null | undefined): boolean {
  return Boolean(email) && beheerders().includes(String(email).trim().toLowerCase());
}

/** Afzender van de inloglinks. */
export const AFZENDER = () => process.env.ALL_ACCESS_FROM_EMAIL ?? process.env.LEAD_FROM_EMAIL ?? "Reactly <info@reactly.nl>";

/** Een korte, nette inlogmail in de stijl van de pas. */
export async function mailInloglink({ aan, link, titel, uitleg, knop }: { aan: string; link: string; titel: string; uitleg: string; knop: string }) {
  const html = `<!doctype html><html lang="nl"><body style="margin:0;background:#f4f4f5;font-family:Helvetica,Arial,sans-serif;color:#0a0a0a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:40px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#0a0a0a;border-radius:20px;padding:36px;color:#fff">
<tr><td style="font-size:26px;font-weight:700;font-style:italic">Reactly</td></tr>
<tr><td style="padding-top:4px;font-size:10px;letter-spacing:4px;text-transform:uppercase;color:rgba(255,255,255,.6)">All Access</td></tr>
<tr><td style="padding-top:28px;font-size:20px;font-weight:600">${titel}</td></tr>
<tr><td style="padding-top:10px;font-size:14px;line-height:1.6;color:rgba(255,255,255,.7)">${uitleg}</td></tr>
<tr><td style="padding-top:26px"><a href="${link}" style="display:inline-block;background:#fff;color:#0a0a0a;text-decoration:none;font-weight:600;font-size:14px;padding:13px 22px;border-radius:999px">${knop}</a></td></tr>
<tr><td style="padding-top:26px;font-size:12px;line-height:1.6;color:rgba(255,255,255,.45)">Heb je dit niet aangevraagd? Dan kun je deze mail negeren.</td></tr>
</table></td></tr></table></body></html>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: AFZENDER(), to: [aan], subject: titel, html, text: `${uitleg} ${link}` }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`Resend gaf ${res.status}`);
}
