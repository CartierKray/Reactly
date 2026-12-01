import Link from "next/link";
import { ArrowRight, Check, Clock, Sparkles, type LucideIcon } from "lucide-react";

import { euro } from "@/lib/content";
import { order } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * components/site/PrijsKaart.tsx
 *
 * Eén premium prijskaart voor de homepage (websitepakketten) en de
 * dienstenpagina (web- en marketingpakketten): eigen kleur en icoon, de prijs
 * groot (met korting als die er is), wat erin zit, het AI-onderdeel en een
 * duidelijke knop. Het populairste pakket is diep, met een lichtrand die
 * rondloopt. De hele kaart is de link naar de aanvraag met dat pakket.
 */

export type PrijsKaartData = {
  naam: string;
  prijs: number | null;
  oudePrijs?: number;
  /** Onder de prijs, bijvoorbeeld "eenmalig, excl. btw". */
  prijsNoot: string;
  omschrijving?: string;
  punten: string[];
  ai?: { label: string; included: boolean };
  levering?: string;
  uitgelicht?: boolean;
  /** Kleur als "r g b". */
  toon: string;
  icon: LucideIcon;
  href: string;
  cta: string;
  bron: string;
};

export function PrijsKaart({ kaart: k, index }: { kaart: PrijsKaartData; index: number }) {
  const korting = k.prijs && k.oudePrijs ? Math.round((1 - k.prijs / k.oudePrijs) * 100) : 0;

  return (
    <Link
      href={k.href}
      data-bron={k.bron}
      style={{ ...order(index, { "--stagger": "80ms" }), ["--tone" as string]: k.toon }}
      className={cn(
        "reveal-item group relative isolate flex flex-col rounded-[1.75rem] border p-6 transition-[transform,box-shadow,border-color] duration-500 ease-premium hover:-translate-y-1.5 md:p-7",
        k.uitgelicht
          ? "deep noise border-white/10 bg-page text-white after:rounded-[inherit] shadow-[0_44px_100px_-44px_rgb(var(--tone)/0.85)]"
          : "border-line bg-surface shadow-card hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_36px_80px_-40px_rgb(var(--tone)/0.7)]",
      )}
    >
      {/* Geen overflow-hidden op de kaart: die zou deze lichtrand (precies op de rand) wegknippen. */}
      {k.uitgelicht && <span aria-hidden className="pass-rand absolute -inset-px -z-10 rounded-[calc(1.75rem+1px)] opacity-80" />}
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-48 rounded-[inherit] transition-opacity duration-700",
          k.uitgelicht
            ? "bg-[radial-gradient(90%_100%_at_50%_0%,rgb(var(--tone)/0.32),transparent_70%)]"
            : "bg-[radial-gradient(90%_100%_at_50%_0%,rgb(var(--tone)/0.12),transparent_70%)] opacity-70 group-hover:opacity-100",
        )}
      />

      <div className="flex items-start justify-between gap-3">
        <span className="flex items-center gap-3">
          <span
            className={cn(
              "grid h-11 w-11 shrink-0 place-items-center rounded-2xl border transition-transform duration-500 ease-premium group-hover:-rotate-6 group-hover:scale-110",
              k.uitgelicht
                ? "border-white/15 bg-[rgb(var(--tone)/0.2)] text-[rgb(var(--tone))]"
                : "border-[rgb(var(--tone)/0.25)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.2),rgb(var(--tone)/0.06))] text-[rgb(var(--tone))] shadow-[0_10px_24px_-12px_rgb(var(--tone)/0.8)]",
            )}
          >
            <k.icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />
          </span>
          <span className={cn("text-[1.15rem] font-semibold tracking-[-0.02em]", k.uitgelicht ? "text-white" : "text-ink")}>{k.naam}</span>
        </span>
        {k.uitgelicht ? (
          <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#0a0b10] shadow-[0_8px_20px_-8px_rgb(255_255_255/0.6)]">
            Meest gekozen
          </span>
        ) : korting > 0 ? (
          <span className="shrink-0 rounded-full bg-[rgb(var(--tone)/0.12)] px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-[0.14em] text-[color:color-mix(in_srgb,rgb(var(--tone))_75%,black)] dark:text-[rgb(var(--tone))]">
            −{korting}%
          </span>
        ) : null}
      </div>

      <div className="mt-6 flex items-baseline gap-2.5">
        <span className={cn("text-[2.5rem] font-semibold leading-none tracking-[-0.04em]", k.uitgelicht ? "text-white" : "text-ink")}>{k.prijs ? euro(k.prijs) : "Op maat"}</span>
        {k.oudePrijs && <span className={cn("text-[13px] line-through", k.uitgelicht ? "text-white/40" : "text-ink-subtle")}>{euro(k.oudePrijs)}</span>}
      </div>
      <p className={cn("mt-1.5 text-[11.5px]", k.uitgelicht ? "text-white/55" : "text-ink-subtle")}>{k.prijsNoot}</p>
      {k.omschrijving && <p className={cn("mt-4 text-[13px] leading-relaxed", k.uitgelicht ? "text-white/70" : "text-ink-muted")}>{k.omschrijving}</p>}

      <span aria-hidden className={cn("mt-5 h-px", k.uitgelicht ? "bg-[linear-gradient(90deg,rgb(var(--tone)/0.6),rgb(255_255_255/0.1)_50%,transparent)]" : "bg-[linear-gradient(90deg,rgb(var(--tone)/0.45),hsl(var(--border))_50%,transparent)]")} />

      <ul className="mt-5 flex-1 space-y-2.5">
        {k.punten.map((p) => (
          <li key={p} className={cn("flex items-start gap-2.5 text-[13px] leading-snug", k.uitgelicht ? "text-white/85" : "text-ink")}>
            <span className="mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[rgb(var(--tone)/0.16)] text-[rgb(var(--tone))]">
              <Check className="h-2.5 w-2.5" strokeWidth={3.2} aria-hidden />
            </span>
            {p}
          </li>
        ))}
        {k.ai && (
          <li className={cn("flex items-start gap-2.5 text-[13px] font-medium leading-snug", k.uitgelicht ? "text-white" : "text-ink")}>
            <span className="mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[rgb(var(--tone))] text-white shadow-[0_0_12px_rgb(var(--tone)/0.7)]">
              <Sparkles className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden />
            </span>
            {k.ai.included ? `Inclusief ${k.ai.label}` : k.ai.label}
          </li>
        )}
      </ul>

      {k.levering && (
        <p className={cn("mt-6 inline-flex items-center gap-1.5 text-[11.5px]", k.uitgelicht ? "text-white/55" : "text-ink-subtle")}>
          <Clock className="h-3.5 w-3.5" aria-hidden />
          {k.levering}
        </p>
      )}

      <span
        className={cn(
          // relative + overflow-hidden: de glans van .btn-primary blijft zo binnen de knop (anders schoof hij over de buurkaart).
          "relative isolate mt-5 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl py-3 text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-all duration-500 ease-premium",
          k.uitgelicht
            ? "btn-primary shadow-[0_14px_32px_-12px_rgb(var(--btn-glow-rgb)/0.7)]"
            : "border border-line-strong text-ink group-hover:border-transparent group-hover:bg-ink group-hover:text-page group-hover:shadow-[0_14px_30px_-14px_rgb(var(--tone)/0.9)]",
        )}
      >
        {k.cta}
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}
