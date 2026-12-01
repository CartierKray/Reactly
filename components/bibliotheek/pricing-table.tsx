"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Pricing Table
 *
 * Een prijstabel met een schakelaar maand/jaar, de bedragen die soepel
 * wisselen en één uitgelicht pakket. Geef je eigen pakketten mee; alles
 * schaalt van één tot vier kolommen.
 */

export interface PricingTier {
  name: string;
  description?: string;
  monthly: number;
  yearly: number;
  features: string[];
  cta: string;
  href?: string;
  featured?: boolean;
}

export interface PricingTableProps extends React.HTMLAttributes<HTMLDivElement> {
  tiers: PricingTier[];
  /** Valuta-teken. */
  currency?: string;
  /** Label bij jaarlijks, bijvoorbeeld "2 maanden gratis". */
  yearlyNote?: string;
  color?: string;
}

export function PricingTable({ tiers, currency = "€", yearlyNote = "2 maanden gratis", color = "#6366f1", className, ...props }: PricingTableProps) {
  const [jaar, setJaar] = React.useState(false);
  return (
    <div className={cn("w-full", className)} {...props}>
      <div className="flex justify-center">
        <div role="radiogroup" aria-label="Betaalperiode" className="relative inline-flex rounded-full border border-neutral-200 bg-neutral-100 p-1 dark:border-white/10 dark:bg-white/5">
          <span aria-hidden className={cn("absolute inset-y-1 w-[calc(50%-4px)] rounded-full bg-white shadow transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] dark:bg-white/15", jaar ? "translate-x-full" : "translate-x-0")} />
          {["Maandelijks", "Jaarlijks"].map((l, i) => (
            <button key={l} type="button" role="radio" aria-checked={jaar === (i === 1)} onClick={() => setJaar(i === 1)} className={cn("relative z-10 w-32 rounded-full py-2 text-sm font-medium transition-colors", jaar === (i === 1) ? "text-neutral-950 dark:text-white" : "text-neutral-500")}>
              {l}
            </button>
          ))}
        </div>
      </div>
      <p className={cn("mt-3 text-center text-xs font-medium transition-opacity", jaar ? "opacity-100" : "opacity-0")} style={{ color }}>
        {yearlyNote}
      </p>
      <div className={cn("mt-8 grid gap-4", tiers.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2", tiers.length >= 4 && "lg:grid-cols-4")}>
        {tiers.map((t) => (
          <div
            key={t.name}
            className={cn(
              "relative flex flex-col rounded-3xl border p-7",
              t.featured ? "border-transparent bg-neutral-950 text-white shadow-2xl dark:bg-white dark:text-neutral-950" : "border-neutral-200 bg-white text-neutral-950 dark:border-white/10 dark:bg-neutral-950 dark:text-white",
            )}
            style={t.featured ? { boxShadow: `0 30px 70px -30px ${color}` } : undefined}
          >
            {t.featured && <span className="absolute -top-3 left-7 rounded-full px-3 py-1 text-[11px] font-semibold text-white" style={{ background: color }}>Meest gekozen</span>}
            <p className="text-sm font-semibold">{t.name}</p>
            {t.description && <p className={cn("mt-1 text-sm", t.featured ? "opacity-70" : "text-neutral-500 dark:text-white/55")}>{t.description}</p>}
            <p className="mt-6 flex items-baseline gap-1.5">
              <span key={`${t.name}-${jaar}`} className="text-4xl font-semibold tracking-tight [animation:prijs-in_0.4s_ease-out]">
                {currency} {(jaar ? t.yearly : t.monthly).toLocaleString("nl-NL")}
              </span>
              <span className={cn("text-sm", t.featured ? "opacity-60" : "text-neutral-500 dark:text-white/50")}>/{jaar ? "jaar" : "maand"}</span>
            </p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0" aria-hidden style={{ color }}>
                    <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className={t.featured ? "opacity-85" : "text-neutral-700 dark:text-white/75"}>{f}</span>
                </li>
              ))}
            </ul>
            <a
              href={t.href ?? "#"}
              className={cn("mt-8 inline-flex h-11 items-center justify-center rounded-full text-sm font-semibold transition-opacity hover:opacity-90", t.featured ? "text-white" : "border border-neutral-200 dark:border-white/15")}
              style={t.featured ? { background: color } : undefined}
            >
              {t.cta}
            </a>
          </div>
        ))}
      </div>
      <style>{`@keyframes prijs-in { from { opacity: 0; transform: translateY(6px); } }`}</style>
    </div>
  );
}
