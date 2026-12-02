"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Quantity Input
 *
 * Een aantalkiezer met min- en plusknop. Het getal rolt omhoog of omlaag mee
 * met je klik, en de knoppen doven uit bij het minimum of maximum.
 */

export interface QuantityInputProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  className?: string;
}

function Knop({ label, children, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-10 place-items-center rounded-xl text-neutral-700 transition hover:bg-neutral-100 active:scale-90 disabled:pointer-events-none disabled:opacity-30 dark:text-white/80 dark:hover:bg-white/10"
      {...props}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
        {children}
      </svg>
    </button>
  );
}

export function QuantityInput({ value, defaultValue = 1, onChange, min = 0, max = 99, step = 1, label = "Aantal", className }: QuantityInputProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const [omhoog, setOmhoog] = React.useState(true);
  const n = value ?? eigen;

  const zet = (v: number) => {
    const k = Math.min(max, Math.max(min, v));
    if (k === n) return;
    setOmhoog(k > n);
    if (value === undefined) setEigen(k);
    onChange?.(k);
  };

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("inline-flex h-12 items-center gap-1 rounded-2xl border border-neutral-200 bg-white p-1 shadow-sm dark:border-white/10 dark:bg-neutral-900", className)}
    >
      <Knop label="Minder" onClick={() => zet(n - step)} disabled={n <= min}>
        <path d="M5 12h14" />
      </Knop>
      <output aria-live="polite" className="relative grid h-full w-11 place-items-center overflow-hidden text-base font-semibold tabular-nums text-neutral-950 dark:text-white">
        <span key={n} className={omhoog ? "motion-safe:animate-quantity-up" : "motion-safe:animate-quantity-down"}>
          {n}
        </span>
      </output>
      <Knop label="Meer" onClick={() => zet(n + step)} disabled={n >= max}>
        <path d="M12 5v14M5 12h14" />
      </Knop>
    </div>
  );
}
