import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Download, ExternalLink, Receipt } from "lucide-react";

import { HervatKnop, NaarJaarKnop, OpzegKnop } from "@/components/account/AbonnementActies";
import BeheerBalk from "@/components/account/BeheerBalk";
import AccountInlog from "@/components/account/Inlog";
import Upsell from "@/components/account/Upsell";
import { AllAccessPass } from "@/components/site/AllAccess";
import { PortaalKnop } from "@/components/site/bibliotheek/Account";
import { gegevensVan, huidigeSessie } from "@/lib/account/cache";
import { datum, dagenTot, euroBedrag } from "@/lib/account/format";
import { doelKlant } from "@/lib/account/sessie";
import { BESPARING, PLAN_NAAM, PRIJZEN, VOORDELEN, bedrag } from "@/lib/all-access/aanbod";
import { BIBLIOTHEEK_CIJFERS } from "@/lib/bibliotheek";

export const metadata: Metadata = { title: "Abonnement" };

const STATUS: Record<string, { label: string; kleur: string }> = {
  active: { label: "Actief", kleur: "bg-emerald-500" },
  trialing: { label: "Proefperiode", kleur: "bg-sky-500" },
  past_due: { label: "Betaling mislukt", kleur: "bg-amber-500" },
  unpaid: { label: "Onbetaald", kleur: "bg-red-500" },
  incomplete: { label: "Wacht op betaling", kleur: "bg-amber-500" },
};

export default async function AccountAbonnement({ searchParams }: { searchParams: { lid?: string } }) {
  const sessie = await huidigeSessie();
  if (!sessie) return <AccountInlog />;
  const klant = doelKlant(sessie, searchParams.lid);
  const lid = klant ? await gegevensVan(klant) : null;
  const a = lid?.abonnement ?? null;
  const voorLid = sessie.beheerder ? klant : null;
  const status = a ? (a.stopt ? { label: "Opgezegd", kleur: "bg-amber-500" } : (STATUS[a.status] ?? { label: a.status, kleur: "bg-ink-subtle" })) : null;

  return (
    <div className="mx-auto max-w-[1180px]">
      {sessie.beheerder && <BeheerBalk email={lid?.email} klant={klant} />}
      <header className="enter">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Abonnement</p>
        <h1 className="mt-2 text-[1.9rem] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[2.3rem]">Je All Access-pas</h1>
        <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">Verlengen, overstappen of opzeggen: je regelt het hier zelf, zonder gedoe en zonder kleine lettertjes.</p>
      </header>

      {!lid && sessie.beheerder && (
        <p className="mt-8 rounded-2xl border border-dashed border-line p-6 text-[13px] text-ink-muted">
          Als beheerder heb je altijd volledige toegang. Kies een lid in{" "}
          <Link href="/dashboard/leden" className="font-medium text-ink underline underline-offset-2">
            alle leden
          </Link>{" "}
          om zijn abonnement te zien of te wijzigen.
        </p>
      )}

      {lid && !a && (
        <div className="mt-8 rounded-[1.6rem] border border-line bg-surface p-6 sm:p-8">
          <p className="text-[15px] font-semibold text-ink">{lid.eerderLid ? "Je abonnement is afgelopen" : "Nog geen abonnement"}</p>
          <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-ink-muted">
            {lid.eerderLid ? "Je favorieten en berichten staan nog klaar. Word opnieuw lid en alle code staat meteen weer open." : "Word lid en alle code staat meteen voor je open."}
          </p>
          <Link href="/componenten#all-access" className="btn btn-primary group mt-5">
            {lid.eerderLid ? "Opnieuw lid worden" : "Word lid"}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
      )}

      {lid && a && (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <section className="deep noise relative isolate overflow-hidden rounded-[1.8rem] border border-white/10 bg-page p-6 text-white after:rounded-[inherit] sm:p-8">
              <div aria-hidden className="pointer-events-none absolute -left-20 -top-24 -z-10 h-72 w-72 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
              <div aria-hidden className="pointer-events-none absolute -bottom-24 right-0 -z-10 h-72 w-96 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">Huidig plan</p>
                  <p className="mt-2 text-[1.7rem] font-semibold leading-none tracking-[-0.02em]">{PLAN_NAAM[a.plan]}</p>
                  <p className="mt-2 text-[13px] text-white/65">{a.bedrag != null ? `${euroBedrag(a.bedrag)} per ${a.plan === "jaar" ? "jaar" : "maand"}` : "Bedrag in Stripe"}</p>
                </div>
                {status && (
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-3 py-1.5 text-[11.5px] font-medium">
                    <span className={`h-2 w-2 rounded-full ${status.kleur}`} />
                    {status.label}
                  </span>
                )}
              </div>

              <dl className="mt-7 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
                {[
                  { dt: a.stopt ? "Toegang tot" : "Verlengt op", dd: datum(a.tot), noot: `${a.stopt ? "nog" : "over"} ${dagenTot(a.tot)} dagen` },
                  { dt: "Lid sinds", dd: datum(a.sinds), noot: lid.email ?? "" },
                  { dt: "Componenten", dd: `${BIBLIOTHEEK_CIJFERS.componenten} open`, noot: "en alles wat erbij komt" },
                ].map((r) => (
                  <div key={r.dt} className="bg-[hsl(var(--page))] px-4 py-4">
                    <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/45">{r.dt}</dt>
                    <dd className="mt-1.5 text-[14px] font-medium">{r.dd}</dd>
                    {r.noot && <dd className="mt-0.5 truncate text-[11px] text-white/45">{r.noot}</dd>}
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-start gap-3">
                {sessie.beheerder ? (
                  <a href={`https://dashboard.stripe.com/customers/${a ? lid.klant : ""}`} target="_blank" rel="noopener noreferrer" className="btn btn-glass">
                    Open in Stripe
                    <ExternalLink className="h-4 w-4" aria-hidden />
                  </a>
                ) : (
                  <PortaalKnop />
                )}
              </div>
            </section>

            {a.stopt ? (
              <section className="rounded-[1.6rem] border border-amber-500/30 bg-amber-500/[0.06] p-6">
                <p className="text-[15px] font-semibold text-ink">Je abonnement stopt op {datum(a.tot)}</p>
                <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-ink-muted">Bedacht? Trek je opzegging in en alles loopt gewoon door, zonder extra kosten.</p>
                <div className="mt-5">
                  <HervatKnop klant={voorLid} />
                </div>
              </section>
            ) : (
              a.plan === "maand" && (
                <section id="overstappen" className="relative scroll-mt-24 overflow-hidden rounded-[1.6rem] border border-emerald-500/30 bg-[linear-gradient(150deg,rgb(16_185_129/0.1),transparent_55%)] p-6 sm:p-7">
                  <p className="inline-flex rounded-full bg-emerald-500/15 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                    Twee maanden gratis
                  </p>
                  <p className="mt-3 text-[1.25rem] font-semibold tracking-[-0.01em] text-ink">Stap over op jaarlijks</p>
                  <p className="mt-1.5 max-w-lg text-[13px] leading-relaxed text-ink-muted">
                    {bedrag(PRIJZEN.jaar)} per jaar in plaats van {bedrag(PRIJZEN.maand * 12)}. Wat je deze maand al betaalde, wordt verrekend.
                  </p>
                  <div className="mt-5">
                    <NaarJaarKnop klant={voorLid} prijs={bedrag(PRIJZEN.jaar)} besparing={BESPARING} />
                  </div>
                </section>
              )
            )}

            <section className="rounded-[1.6rem] border border-line bg-surface">
              <div className="flex items-center gap-2 border-b border-line px-5 py-4">
                <Receipt className="h-4 w-4 text-ink" aria-hidden />
                <h2 className="text-[14px] font-semibold text-ink">Facturen</h2>
              </div>
              {lid.facturen.length ? (
                <ul className="divide-y divide-line">
                  {lid.facturen.map((f) => (
                    <li key={f.id} className="flex items-center justify-between gap-4 px-5 py-3.5 text-[13px]">
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-ink">{f.nummer ?? "Factuur"}</span>
                        <span className="text-[11.5px] text-ink-muted">{datum(f.datum)}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-4">
                        <span className="tabular-nums text-ink">{euroBedrag(f.bedrag)}</span>
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${f.status === "paid" ? "bg-emerald-500/12 text-emerald-700 dark:text-emerald-300" : "bg-amber-500/12 text-amber-700 dark:text-amber-300"}`}>
                          {f.status === "paid" ? "Betaald" : f.status === "open" ? "Open" : (f.status ?? "")}
                        </span>
                        {(f.pdf ?? f.url) && (
                          <a href={(f.pdf ?? f.url)!} target="_blank" rel="noopener noreferrer" aria-label={`Download ${f.nummer ?? "factuur"}`} className="grid h-8 w-8 place-items-center rounded-full text-ink-muted hover:bg-surface-sunken hover:text-ink">
                            <Download className="h-4 w-4" aria-hidden />
                          </a>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-5 py-6 text-[12.5px] text-ink-muted">Nog geen facturen.</p>
              )}
            </section>

            {!a.stopt && (
              <section className="px-1">
                <OpzegKnop klant={voorLid} tot={datum(a.tot)} />
              </section>
            )}
          </div>

          <aside className="space-y-5">
            <div className="deep noise relative isolate overflow-hidden rounded-[1.6rem] border border-white/10 bg-page p-5 text-white after:rounded-[inherit]">
              <AllAccessPass compact onderdelen={BIBLIOTHEEK_CIJFERS.componenten} plan={a.plan} />
            </div>
            <div className="rounded-[1.4rem] border border-line bg-surface p-5">
              <p className="text-[13.5px] font-semibold text-ink">In je pas</p>
              <ul className="mt-3 space-y-2">
                {VOORDELEN.map((v) => (
                  <li key={v} className="flex items-start gap-2.5 text-[12.5px] text-ink-muted">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" strokeWidth={3} aria-hidden />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      )}

      <div className="mt-12">
        <Upsell titel="Meer uit je lidmaatschap" />
      </div>
    </div>
  );
}
