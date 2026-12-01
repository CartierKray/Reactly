import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, MessagesSquare } from "lucide-react";

import { datum, euroBedrag, tijdstip } from "@/lib/account/format";
import { ledenLijst } from "@/lib/account/gegevens";
import { PLAN_NAAM } from "@/lib/all-access/aanbod";

/**
 * app/dashboard/(app)/leden/page.tsx
 *
 * Alle Reactly All Access-leden uit Stripe: plan, status, verlenging en of
 * er een bericht op antwoord wacht. Vanuit hier open je het account van een
 * lid (meekijken, antwoorden, abonnement wijzigen) in het ledendashboard.
 */

export const metadata: Metadata = { title: "Leden" };
export const dynamic = "force-dynamic";

const STATUS: Record<string, string> = {
  active: "Actief",
  trialing: "Proef",
  past_due: "Betaling mislukt",
  unpaid: "Onbetaald",
  canceled: "Gestopt",
  incomplete: "Onvolledig",
  incomplete_expired: "Verlopen",
  paused: "Gepauzeerd",
};

export default async function LedenPagina() {
  const data = await ledenLijst().catch((e) => {
    console.error("[dashboard] leden laden mislukt:", e instanceof Error ? e.message : e);
    return null;
  });
  const leden = data?.leden ?? [];
  const actief = leden.filter((l) => ["active", "trialing", "past_due"].includes(l.status));
  const mrr = actief.reduce((som, l) => som + (l.bedrag ?? 0) / (l.plan === "jaar" ? 12 : 1), 0);

  return (
    <div className="mx-auto max-w-[1200px]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-[1.6rem] font-semibold tracking-[-0.02em] text-ink">Leden</h1>
          <p className="mt-1 text-[13px] text-ink-muted">Reactly All Access: wie er lid is, wat ze betalen en wie op antwoord wacht.</p>
        </div>
        <Link href="/account" className="btn btn-outline btn-sm">
          Ledendashboard
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        {[
          { label: "Actief", waarde: String(actief.length) },
          { label: "MRR", waarde: euroBedrag(Math.round(mrr)) },
          { label: "Jaarlijks", waarde: String(actief.filter((l) => l.plan === "jaar").length) },
          { label: "Wacht op antwoord", waarde: String(leden.filter((l) => l.ongelezen > 0).length) },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-line bg-surface p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">{s.label}</p>
            <p className="mt-2 text-[1.4rem] font-semibold tracking-[-0.02em] text-ink">{s.waarde}</p>
          </div>
        ))}
      </div>

      {!data ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-6 text-[13px] text-ink-muted">
          Stripe is nog niet gekoppeld (STRIPE_SECRET_KEY). Zodra dat zo is, verschijnen hier alle leden.
        </p>
      ) : leden.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-line p-6 text-[13px] text-ink-muted">Nog geen leden. De eerste aanmelding verschijnt hier vanzelf.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[760px] text-left text-[12.5px]">
            <thead className="border-b border-line text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
              <tr>
                <th className="px-4 py-3 font-semibold">Lid</th>
                <th className="px-4 py-3 font-semibold">Plan</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Verlengt / stopt</th>
                <th className="px-4 py-3 font-semibold">Berichten</th>
                <th className="px-4 py-3 font-semibold" />
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {leden.map((l) => {
                const q = `?lid=${encodeURIComponent(l.klant)}`;
                return (
                  <tr key={l.klant} className="align-middle">
                    <td className="px-4 py-3.5">
                      <Link href={`/account${q}`} className="font-medium text-ink hover:underline">
                        {l.email ?? l.klant}
                      </Link>
                      <p className="text-[11px] text-ink-subtle">Sinds {datum(l.sinds)}</p>
                    </td>
                    <td className="px-4 py-3.5 text-ink">
                      {PLAN_NAAM[l.plan]}
                      {l.bedrag != null && <span className="text-ink-subtle"> · {euroBedrag(l.bedrag)}</span>}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full border border-line px-2 py-0.5 text-[11px] text-ink-muted">{l.stopt && l.status === "active" ? "Opgezegd" : (STATUS[l.status] ?? l.status)}</span>
                    </td>
                    <td className="px-4 py-3.5 text-ink-muted">{datum(l.tot)}</td>
                    <td className="px-4 py-3.5">
                      <Link href={`/account/berichten${q}`} className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink">
                        <MessagesSquare className="h-3.5 w-3.5" aria-hidden />
                        {l.ongelezen > 0 ? <span className="rounded-full bg-red-500 px-1.5 text-[10px] font-bold text-white">{l.ongelezen}</span> : l.laatsteBericht ? tijdstip(l.laatsteBericht) : "—"}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <a
                        href={`https://dashboard.stripe.com/customers/${l.klant}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11.5px] text-ink-muted hover:text-ink"
                      >
                        Stripe
                        <ExternalLink className="h-3 w-3" aria-hidden />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
