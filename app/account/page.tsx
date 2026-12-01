import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, ArrowRight, Blocks, CalendarClock, Crown, MessagesSquare, Sparkles, Star, Users } from "lucide-react";

import BeheerBalk from "@/components/account/BeheerBalk";
import AccountInlog from "@/components/account/Inlog";
import { KopBlok, OnderdeelTegel, StatTegel, slim } from "@/components/account/Onderdelen";
import RecentBekeken from "@/components/account/RecentBekeken";
import Upsell from "@/components/account/Upsell";
import { AllAccessPass } from "@/components/site/AllAccess";
import { gegevensVan, huidigeSessie } from "@/lib/account/cache";
import { datum, dagenTot, euroBedrag, tijdstip } from "@/lib/account/format";
import { ledenLijst } from "@/lib/account/gegevens";
import { doelKlant } from "@/lib/account/sessie";
import { ongelezen } from "@/lib/account/opslag";
import { BESPARING, PLAN_NAAM, PRIJZEN, bedrag } from "@/lib/all-access/aanbod";
import { BIBLIOTHEEK_CIJFERS, ONDERDELEN } from "@/lib/bibliotheek";

export const metadata: Metadata = { title: { absolute: "Overzicht · Mijn Reactly" } };

type Props = { searchParams: { lid?: string; welkom?: string; fout?: string } };

export default async function AccountOverzicht({ searchParams }: Props) {
  const sessie = await huidigeSessie();
  if (!sessie) return <AccountInlog fout={searchParams.fout} />;

  const klant = doelKlant(sessie, searchParams.lid);
  if (sessie.beheerder && !klant) return <BeheerOverzicht />;

  const lid = klant ? await gegevensVan(klant) : null;
  const a = lid?.abonnement ?? null;
  const favorieten = (lid?.opslag.favorieten ?? []).map((s) => ONDERDELEN.find((o) => o.slug === s)).filter(Boolean).map((o) => slim(o!));
  const nieuw = ONDERDELEN.filter((o) => o.nieuw).map(slim);
  const alle = ONDERDELEN.map(slim);
  const laatste = lid?.opslag.berichten.at(-1);
  const tePlan = a?.plan ?? sessie.plan ?? "jaar";
  const naam = lid?.naam?.split(" ")[0];
  const nietGelezen = lid ? ongelezen(lid.opslag, sessie.beheerder ? "reactly" : "lid") : 0;
  const lidQ = sessie.beheerder && klant ? `?lid=${encodeURIComponent(klant)}` : "";

  return (
    <div className="mx-auto max-w-[1180px]">
      {sessie.beheerder && <BeheerBalk email={lid?.email} klant={klant} />}

      {searchParams.welkom && (
        <p className="enter mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-[12px] font-medium text-emerald-700 dark:text-emerald-300">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          {searchParams.welkom === "terug" ? "Welkom terug, je bent ingelogd" : "Welkom bij All Access! Je pas is actief"}
        </p>
      )}

      <header className="enter flex flex-col gap-2">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Mijn Reactly</p>
        <h1 className="text-[1.9rem] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[2.3rem]">{naam ? `Welkom terug, ${naam}` : "Welkom terug"}</h1>
        <p className="max-w-xl text-[13.5px] leading-relaxed text-ink-muted">
          Alle {BIBLIOTHEEK_CIJFERS.componenten} componenten staan voor je open. Bewaar je favorieten, stel je vragen en beheer je abonnement, allemaal hier.
        </p>
      </header>

      {a?.status === "past_due" && (
        <div role="alert" className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-[13px] text-ink">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
          <span>
            Je laatste betaling is niet gelukt. Werk je betaalmethode bij in{" "}
            <Link href={`/account/abonnement${lidQ}`} className="font-medium underline underline-offset-2">
              je abonnement
            </Link>{" "}
            om je toegang te houden.
          </span>
        </div>
      )}

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatTegel label="Componenten" waarde={String(BIBLIOTHEEK_CIJFERS.componenten)} noot="met broncode, alles open" icon={Blocks} toon="99 102 241" />
        <StatTegel label="Favorieten" waarde={String(favorieten.length)} noot={favorieten.length ? "bewaard in je account" : "markeer er een met een ster"} icon={Star} toon="245 158 11" />
        <StatTegel label="Nieuw" waarde={String(nieuw.length)} noot="recent toegevoegd" icon={Sparkles} toon="16 185 129" />
        <StatTegel
          label={a?.stopt ? "Toegang tot" : "Verlengt op"}
          waarde={a ? datum(a.tot).replace(/ \d{4}$/, "") : sessie.beheerder ? "Altijd" : "Actief"}
          noot={a ? `${a.stopt ? "nog" : "over"} ${dagenTot(a.tot)} dagen` : undefined}
          icon={CalendarClock}
          toon="14 165 233"
        />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-10">
          <section className="space-y-4">
            <KopBlok
              titel="Nieuw in de bibliotheek"
              tekst="Vers toegevoegd: bekijk ze live en kopieer de code."
              actie={
                <Link href={`/account/componenten${lidQ}`} className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-muted hover:text-ink">
                  Alle componenten
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              }
            />
            <div className="grid gap-3 sm:grid-cols-2">
              {nieuw.slice(0, 6).map((o) => (
                <OnderdeelTegel key={o.slug} o={o} />
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <KopBlok titel="Je favorieten" tekst="Componenten die je bewaarde, op elk apparaat." />
            {favorieten.length ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {favorieten.slice(0, 6).map((o) => (
                  <OnderdeelTegel key={o.slug} o={o} />
                ))}
              </div>
            ) : (
              <Link
                href={`/account/componenten${lidQ}`}
                className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-line px-5 py-5 text-[12.5px] text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
              >
                <span className="flex items-center gap-2.5">
                  <Star className="h-4 w-4 shrink-0" aria-hidden />
                  Nog geen favorieten. Geef componenten een ster om ze hier te bewaren.
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            )}
          </section>

          <section className="space-y-4">
            <KopBlok titel="Verder waar je was" tekst="Laatst bekeken in deze browser." />
            <RecentBekeken onderdelen={alle} />
          </section>
        </div>

        <aside className="space-y-5">
          <div className="deep noise relative isolate overflow-hidden rounded-[1.6rem] border border-white/10 bg-page p-5 text-white after:rounded-[inherit]">
            <div aria-hidden className="pointer-events-none absolute -left-16 -top-20 -z-10 h-56 w-56 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
            <AllAccessPass compact onderdelen={BIBLIOTHEEK_CIJFERS.componenten} plan={tePlan} />
            <dl className="mt-5 grid grid-cols-2 gap-3 text-[12px]">
              <div>
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/45">Abonnement</dt>
                <dd className="mt-1 font-medium">{sessie.beheerder && !a ? "Beheerder" : PLAN_NAAM[tePlan]}</dd>
              </div>
              <div>
                <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/45">Bedrag</dt>
                <dd className="mt-1 font-medium">{a?.bedrag != null ? `${euroBedrag(a.bedrag)} / ${a.plan === "jaar" ? "jaar" : "maand"}` : "—"}</dd>
              </div>
            </dl>
            <Link href={`/account/abonnement${lidQ}`} className="btn btn-glass btn-sm mt-5 w-full">
              Abonnement beheren
            </Link>
          </div>

          {a?.plan === "maand" && !a.stopt && (
            <Link
              href={`/account/abonnement${lidQ}#overstappen`}
              className="group relative block overflow-hidden rounded-[1.4rem] border border-emerald-500/30 bg-[linear-gradient(150deg,rgb(16_185_129/0.12),transparent_60%)] p-5"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                <Crown className="h-3 w-3" aria-hidden />
                Bespaar {BESPARING}%
              </span>
              <p className="mt-3 text-[14px] font-semibold text-ink">Stap over op jaarlijks</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">
                {bedrag(PRIJZEN.jaar)} per jaar in plaats van {bedrag(PRIJZEN.maand * 12)}: twee maanden gratis.
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink">
                Bekijk de overstap
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </Link>
          )}

          <Link href={`/account/berichten${lidQ}`} className="group block rounded-[1.4rem] border border-line bg-surface p-5 transition-colors hover:border-line-strong">
            <span className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-[13.5px] font-semibold text-ink">
                <MessagesSquare className="h-4 w-4" aria-hidden />
                Berichten
              </span>
              {nietGelezen > 0 && <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">{nietGelezen} nieuw</span>}
            </span>
            {laatste ? (
              <>
                <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-ink-muted">
                  <span className="font-medium text-ink">{laatste.van === "reactly" ? "Reactly" : "Jij"}: </span>
                  {laatste.tekst}
                </p>
                <p className="mt-2 text-[11px] text-ink-subtle">{tijdstip(laatste.t)}</p>
              </>
            ) : (
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-muted">Vraag, idee of een component nodig dat er nog niet is? Stuur ons een bericht: we reageren binnen een werkdag.</p>
            )}
            <span className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-muted transition-colors group-hover:text-ink">
              Open berichten
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </Link>
        </aside>
      </div>

      <div className="mt-12">
        <Upsell />
      </div>
    </div>
  );
}

/** Een beheerder zonder gekozen lid: de leden in het kort. */
async function BeheerOverzicht() {
  const data = await ledenLijst().catch(() => null);
  const leden = data?.leden ?? [];
  const actief = leden.filter((l) => ["active", "trialing", "past_due"].includes(l.status));
  const mrr = actief.reduce((som, l) => som + (l.bedrag ?? 0) / (l.plan === "jaar" ? 12 : 1), 0);
  const wachten = leden.filter((l) => l.ongelezen > 0);

  return (
    <div className="mx-auto max-w-[1180px]">
      <BeheerBalk />
      <header className="enter">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Beheer</p>
        <h1 className="mt-2 text-[1.9rem] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[2.3rem]">All Access-leden</h1>
        <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">
          Als beheerder zie je elk account: open een lid om mee te kijken, berichten te beantwoorden of het abonnement te wijzigen.
        </p>
      </header>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatTegel label="Actieve leden" waarde={String(actief.length)} icon={Users} toon="99 102 241" />
        <StatTegel label="Per maand" waarde={euroBedrag(Math.round(mrr))} noot="terugkerend, jaar omgerekend" icon={CalendarClock} toon="16 185 129" />
        <StatTegel label="Wacht op antwoord" waarde={String(wachten.length)} icon={MessagesSquare} toon="239 68 68" />
        <StatTegel label="Stopt binnenkort" waarde={String(actief.filter((l) => l.stopt).length)} icon={AlertTriangle} toon="245 158 11" />
      </div>

      {!data && (
        <p className="mt-8 rounded-2xl border border-dashed border-line p-5 text-[13px] text-ink-muted">
          Stripe is nog niet gekoppeld. Zodra STRIPE_SECRET_KEY en de prijzen zijn ingesteld, zie je hier alle leden en hun berichten.
        </p>
      )}

      {leden.length > 0 && (
        <section className="mt-10 space-y-3">
          <KopBlok
            titel={wachten.length ? "Wacht op antwoord" : "Laatste leden"}
            actie={
              <Link href="/dashboard/leden" className="group inline-flex items-center gap-1.5 text-[12px] font-medium text-ink-muted hover:text-ink">
                Alle leden
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            }
          />
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {(wachten.length ? wachten : leden).slice(0, 8).map((l) => (
              <li key={l.klant}>
                <Link
                  href={`/account${l.ongelezen ? "/berichten" : ""}?lid=${encodeURIComponent(l.klant)}`}
                  className="flex items-center justify-between gap-4 px-4 py-3.5 text-[13px] transition-colors hover:bg-surface-sunken/60"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-medium text-ink">{l.email ?? l.klant}</span>
                    <span className="text-[11.5px] text-ink-muted">
                      {PLAN_NAAM[l.plan]} · {l.stopt ? `stopt ${datum(l.tot)}` : `verlengt ${datum(l.tot)}`}
                    </span>
                  </span>
                  {l.ongelezen > 0 ? (
                    <span className="shrink-0 rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white">{l.ongelezen} nieuw</span>
                  ) : (
                    <ArrowRight className="h-4 w-4 shrink-0 text-ink-subtle" aria-hidden />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
