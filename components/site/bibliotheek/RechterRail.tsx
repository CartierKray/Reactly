"use client";

/**
 * components/site/bibliotheek/RechterRail.tsx
 *
 * De kolom rechts (vanaf desktop): Reactly All Access in het klein, met de
 * pas, de prijs en de weg naar het abonnement. Leden zien hier hun pas en
 * de weg naar hun account.
 */

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { AllAccessLockup, AllAccessPass } from "@/components/site/AllAccess";
import { BESPARING, PER_MAAND, bedrag } from "@/lib/all-access/aanbod";
import { BIBLIOTHEEK_CIJFERS, ONDERDELEN } from "@/lib/bibliotheek";

import { useLid } from "./useLid";

const NIEUW = ONDERDELEN.filter((o) => o.nieuw);

export function RechterRail() {
  const lid = useLid();

  return (
    <aside className="sticky top-[var(--nav-h)] hidden h-[calc(100dvh-var(--nav-h))] overflow-y-auto py-8 pr-5 [scrollbar-width:none] xl:block">
      <div className="deep noise relative isolate overflow-hidden rounded-[1.6rem] border border-white/10 bg-page p-5 text-white">
        <div aria-hidden className="pointer-events-none absolute -left-16 -top-20 -z-10 h-56 w-56 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-10 -z-10 h-56 w-56 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
        <AllAccessLockup variant="inline" className="text-[1rem]" />

        <AllAccessPass compact onderdelen={BIBLIOTHEEK_CIJFERS.componenten} className="mt-5" />

        {lid ? (
          <>
            <p className="mt-5 flex items-center gap-2 text-[13px] font-medium">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              Je pas is actief
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-white/60">Alle code staat voor je open. Kopieer wat je nodig hebt.</p>
            <Link href="/componenten/all-access" className="btn btn-glass btn-sm mt-5 w-full">
              Mijn pas
            </Link>
          </>
        ) : (
          <>
            <p className="mt-5 text-[14px] font-semibold leading-snug">Alle componenten, één abonnement</p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-white/60">
              De broncode van alle {BIBLIOTHEEK_CIJFERS.componenten} componenten, en van alles wat er nog bij komt.
            </p>
            <p className="mt-4 flex items-baseline gap-1.5">
              <span className="text-[1.6rem] font-semibold tracking-[-0.02em]">{bedrag(PER_MAAND.jaar)}</span>
              <span className="text-[11.5px] text-white/55">per maand, jaarlijks</span>
            </p>
            <p className="text-[11px] text-white/45">Of {bedrag(PER_MAAND.maand)} maandelijks · bespaar {BESPARING}%</p>
            <Link href="/componenten#all-access" className="btn btn-primary btn-sm group mt-5 w-full">
              Word lid
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link href="/componenten/all-access#inloggen" className="mt-3 block text-center text-[11.5px] text-white/55 transition-colors hover:text-white">
              Al lid? Log in
            </Link>
          </>
        )}
      </div>

      {NIEUW.length > 0 && (
        <div className="mt-6 px-1">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Nieuw in de bibliotheek</p>
          <ul className="mt-3 space-y-1">
            {NIEUW.map((o) => (
              <li key={o.slug}>
                <Link
                  href={`/componenten/${o.slug}`}
                  style={{ ["--tone" as string]: o.toon }}
                  className="group flex items-center gap-2.5 rounded-xl px-2 py-2 text-[12.5px] text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink"
                >
                  <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))] shadow-[0_0_10px_rgb(var(--tone)/0.8)]" />
                  {o.titel}
                  <ArrowRight className="ml-auto h-3.5 w-3.5 opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
