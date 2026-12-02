"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Cart Button
 *
 * "In winkelmand" dat na een klik verandert in een aantalkiezer, met een
 * vinkje dat even oplicht. Bij nul klapt hij terug naar de knop. Geef
 * onChange mee om je winkelmand bij te werken.
 */

export interface CartButtonProps {
  quantity?: number;
  defaultQuantity?: number;
  onChange?: (quantity: number) => void;
  max?: number;
  label?: string;
  className?: string;
}

export function CartButton({ quantity, defaultQuantity = 0, onChange, max = 9, label = "In winkelmand", className }: CartButtonProps) {
  const [eigen, setEigen] = React.useState(defaultQuantity);
  const n = quantity ?? eigen;
  const zet = (v: number) => {
    const k = Math.min(max, Math.max(0, v));
    if (quantity === undefined) setEigen(k);
    onChange?.(k);
  };
  const knop = "grid size-9 place-items-center rounded-lg text-lg font-medium transition hover:bg-white/15 active:scale-90 disabled:opacity-40 dark:hover:bg-neutral-950/10";

  return (
    <div className={cn("relative inline-flex h-11 min-w-44 overflow-hidden rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950", className)}>
      {n === 0 ? (
        <button type="button" onClick={() => zet(1)} className="flex w-full items-center justify-center gap-2 px-5 text-sm font-semibold motion-safe:animate-cart-in">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M3 4h2l2.4 11h11L21 7H6.2M10 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm8 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
          </svg>
          {label}
        </button>
      ) : (
        <div role="group" aria-label="Aantal in winkelmand" className="flex w-full items-center justify-between px-1 motion-safe:animate-cart-in">
          <button type="button" onClick={() => zet(n - 1)} aria-label="Minder" className={knop}>
            −
          </button>
          <span aria-live="polite" className="flex items-center gap-1.5 text-sm font-semibold tabular-nums">
            <svg viewBox="0 0 24 24" className="size-4 text-emerald-400 dark:text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {n} in winkelmand
          </span>
          <button type="button" onClick={() => zet(n + 1)} aria-label="Meer" disabled={n >= max} className={knop}>
            +
          </button>
        </div>
      )}
    </div>
  );
}
