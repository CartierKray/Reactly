import type { Metadata } from "next";
import Link from "next/link";
import { cookies } from "next/headers";
import { AlertCircle, ArrowRight, Check, Sparkles } from "lucide-react";

import { AllAccessLockup, AllAccessPass, AllAccessSection } from "@/components/site/AllAccess";
import { InlogFormulier, PortaalKnop, UitlogKnop } from "@/components/site/bibliotheek/Account";
import { Container, Section } from "@/components/site/Layout";
import Reveal from "@/components/site/Reveal";
import { PLAN_NAAM } from "@/lib/all-access/aanbod";
import { PAS_COOKIE, leesPas } from "@/lib/all-access/pas";
import { betalenAan, lopendAbonnement, type Abonnement } from "@/lib/all-access/stripe";
import { isBeheerPas } from "@/lib/all-access/toegang";
import { isBeheerder } from "@/lib/beheer";
import { SESSION_COOKIE, verifySession } from "@/lib/dashboard/auth";
import { BIBLIOTHEEK_CIJFERS } from "@/lib/bibliotheek";
import { paginaMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = paginaMeta({
  titel: "Reactly All Access",
  beschrijving: "Eén abonnement op de broncode van alle Reactly-componenten, per maand of per jaar. Log in of word lid.",
  pad: "/componenten/all-access",
});

const FOUTEN: Record<string, string> = {
  sessie: "We konden je betaling niet koppelen. Is er afgeschreven? Neem dan contact met ons op, dan regelen we het meteen.",
  betaling: "Je betaling is nog niet rond. Probeer het over een minuut opnieuw, of neem contact met ons op.",
  instelling: "All Access is online nog niet helemaal ingesteld. Neem contact met ons op.",
  link: "Deze inloglink is verlopen of al gebruikt. Vraag hieronder een nieuwe aan.",
  abonnement: "We vonden geen lopend abonnement bij deze link. Word lid of neem contact met ons op.",
};

const datum = (unix: number) => new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric" }).format(new Date(unix * 1000));

export default async function AllAccessPagina({ searchParams }: { searchParams: { welkom?: string; fout?: string } }) {
  const gelezen = leesPas(cookies().get(PAS_COOKIE)?.value);
  // Beheerders: ingelogd op het dashboard, of een beheerderspas via de inloglink.
  const beheerPas = Boolean(gelezen && isBeheerPas(gelezen.pas) && isBeheerder(gelezen.pas.email));
  const beheerder = beheerPas || (await verifySession(cookies().get(SESSION_COOKIE)?.value));
  let abonnement: Abonnement | null = null;
  if (gelezen && !beheerPas && betalenAan()) abonnement = await lopendAbonnement(gelezen.pas.klant).catch(() => null);
  const lid = beheerder || Boolean(gelezen && (!gelezen.verlopen || abonnement));
  const fout = searchParams.fout ? FOUTEN[searchParams.fout] : undefined;

  if (lid) {
    const plan = abonnement?.plan ?? gelezen?.pas.plan ?? "jaar";
    const welkom = searchParams.welkom;
    return (
      <Section className="pt-[calc(var(--nav-h)+3rem)] md:pt-[calc(var(--nav-h)+4.5rem)]">
        <Container>
          <div className="deep noise relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-page text-white">
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -left-24 -top-32 h-[460px] w-[460px] bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
              <div className="absolute -bottom-40 right-[8%] h-[480px] w-[560px] bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
              <div className="bg-grid mask-radial absolute inset-0 opacity-[0.14]" />
            </div>
            <div className="grid items-center gap-12 px-6 py-14 sm:px-10 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-14 lg:py-20">
              <div>
                {welkom ? (
                  <p className="enter inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-400/10 px-3 py-1.5 text-[12px] font-medium text-emerald-200">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden />
                    {welkom === "terug" ? "Welkom terug, je bent ingelogd" : "Welkom! Je pas is actief"}
                  </p>
                ) : (
                  <AllAccessLockup variant="inline" className="text-[1.1rem]" />
                )}
                <h1 className="mt-5 text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[2.5rem] md:text-[3rem]">
                  Je pas voor de <span className="text-gradient">hele bibliotheek</span>
                </h1>
                <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-white/65 md:text-[15px]">
                  Alle code staat voor je open: bij elk component vind je nu de broncode, de CSS en het voorbeeld om te kopiëren.
                </p>

                <dl className="mt-8 grid max-w-md grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                  <div className="bg-[hsl(var(--page))] px-4 py-3.5">
                    <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">{beheerder ? "Toegang" : "Abonnement"}</dt>
                    <dd className="mt-1.5 text-[14px] font-medium">{beheerder ? "Beheerder" : PLAN_NAAM[plan]}</dd>
                  </div>
                  <div className="bg-[hsl(var(--page))] px-4 py-3.5">
                    <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">
                      {beheerder || !abonnement ? "Status" : abonnement.stopt ? "Toegang tot" : "Verlengt op"}
                    </dt>
                    <dd className="mt-1.5 text-[14px] font-medium">{beheerder ? "Alles open" : abonnement ? datum(abonnement.tot) : "Actief"}</dd>
                  </div>
                  {gelezen?.pas.email && (
                    <div className="col-span-2 bg-[hsl(var(--page))] px-4 py-3.5">
                      <dt className="text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">E-mailadres</dt>
                      <dd className="mt-1.5 truncate text-[14px] font-medium">{gelezen.pas.email}</dd>
                    </div>
                  )}
                </dl>

                <div className="mt-8 flex flex-wrap items-start gap-3">
                  <Link href="/account" className="btn btn-primary group">
                    Naar je dashboard
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                  <Link href="/componenten" className="btn btn-glass">
                    Naar de componenten
                  </Link>
                  {beheerder ? (
                    <Link href="/dashboard" className="btn btn-glass">
                      Naar het dashboard
                    </Link>
                  ) : (
                    <PortaalKnop />
                  )}
                </div>
                {gelezen && <UitlogKnop className="mt-6" />}
              </div>
              <AllAccessPass onderdelen={BIBLIOTHEEK_CIJFERS.componenten} plan={plan} className="lg:justify-self-end" />
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <Section className="pb-0 pt-[calc(var(--nav-h)+3rem)] md:pb-0 md:pt-[calc(var(--nav-h)+4.5rem)]">
        <Container>
          {(fout || gelezen?.verlopen) && (
            <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-[13px] leading-relaxed text-ink">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
              {fout ?? "Je pas is verlopen. Loopt je abonnement nog? Log hieronder opnieuw in."}
            </div>
          )}
          <Reveal>
            <AllAccessSection betalen={betalenAan()} aantallen={BIBLIOTHEEK_CIJFERS} />
          </Reveal>
        </Container>
      </Section>

      <Section id="inloggen" aria-labelledby="inloggen-titel" className="scroll-mt-24">
        <Container className="max-w-[880px]">
          <Reveal className="card grid gap-8 p-6 sm:p-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Al lid?</p>
              <h2 id="inloggen-titel" className="mt-2 text-[1.5rem] font-semibold tracking-[-0.02em] text-ink">
                Log in zonder wachtwoord
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-ink-muted">
                Vul het e-mailadres van je abonnement in. Je krijgt een link die een kwartier geldig is.
              </p>
              <ul className="mt-4 space-y-1.5 text-[12.5px] text-ink-muted">
                {["Werkt op elk apparaat", "Geen wachtwoord om te onthouden"].map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" strokeWidth={3} aria-hidden />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <InlogFormulier />
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
