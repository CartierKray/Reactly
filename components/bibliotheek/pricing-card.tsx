import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Pricing Card
 *
 * Eén prijskaart: naam, korte uitleg, een grote prijs met periode, een lijst
 * met vinkjes en een knop. Met featured wordt hij donker met een gloeiende
 * rand en een label "Populair". Puur CSS, ook als servercomponent.
 */

export interface PricingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  cta?: string;
  href?: string;
  featured?: boolean;
}

export function PricingCard({ name, price, period = "per maand", description, features, cta = "Kies dit pakket", href = "#", featured = false, className, ...props }: PricingCardProps) {
  return (
    <div
      className={cn(
        "relative flex w-full max-w-xs flex-col rounded-3xl border p-6",
        featured
          ? "border-transparent bg-neutral-950 text-white shadow-[0_30px_60px_-30px_rgba(99,102,241,0.6)] ring-1 ring-indigo-400/40 dark:bg-neutral-900"
          : "border-neutral-200 bg-white text-neutral-950 dark:border-white/10 dark:bg-neutral-950 dark:text-white",
        className,
      )}
      {...props}
    >
      {featured && (
        <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white shadow">Populair</span>
      )}
      <p className="text-sm font-semibold">{name}</p>
      {description && <p className={cn("mt-1 text-sm", featured ? "text-white/60" : "text-neutral-500 dark:text-white/50")}>{description}</p>}
      <p className="mt-6 flex items-baseline gap-1.5">
        <span className="text-4xl font-semibold tracking-tight">{price}</span>
        <span className={cn("text-sm", featured ? "text-white/55" : "text-neutral-500 dark:text-white/45")}>{period}</span>
      </p>
      <ul className="mt-6 flex-1 space-y-3 text-sm">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <svg viewBox="0 0 24 24" className={cn("mt-0.5 size-4 shrink-0", featured ? "text-indigo-300" : "text-emerald-500")} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <span className={featured ? "text-white/85" : "text-neutral-700 dark:text-white/75"}>{f}</span>
          </li>
        ))}
      </ul>
      <a
        href={href}
        className={cn(
          "mt-8 inline-flex h-11 items-center justify-center rounded-xl text-sm font-semibold transition",
          featured ? "bg-white text-neutral-950 hover:bg-white/90" : "bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90",
        )}
      >
        {cta}
      </a>
    </div>
  );
}
