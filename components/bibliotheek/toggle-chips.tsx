"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Toggle Chips
 *
 * Filters als ronde labels die je aan- en uitzet: een gekozen label wordt
 * donker met een vinkje dat inschuift. Eén of meerdere tegelijk, met een
 * teller en een wisknop. Voor filters boven een overzicht.
 */

export interface ToggleChipsProps {
  options: string[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  /** Maar één tegelijk. */
  single?: boolean;
  label?: string;
  className?: string;
}

export function ToggleChips({ options, value, defaultValue = [], onChange, single = false, label = "Filters", className }: ToggleChipsProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const gekozen = value ?? eigen;
  const zet = (v: string[]) => {
    if (value === undefined) setEigen(v);
    onChange?.(v);
  };
  const wissel = (o: string) => zet(gekozen.includes(o) ? gekozen.filter((x) => x !== o) : single ? [o] : [...gekozen, o]);

  return (
    <div className={cn("w-full max-w-lg", className)}>
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-neutral-800 dark:text-white/85">
          {label}
          {gekozen.length > 0 && <span className="ml-2 rounded-full bg-neutral-950 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-white dark:bg-white dark:text-neutral-950">{gekozen.length}</span>}
        </p>
        {gekozen.length > 0 && (
          <button type="button" onClick={() => zet([])} className="text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-white/50 dark:hover:text-white">
            Wissen
          </button>
        )}
      </div>
      <div role="group" aria-label={label} className="flex flex-wrap gap-2">
        {options.map((o) => {
          const aan = gekozen.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={aan}
              onClick={() => wissel(o)}
              className={cn(
                "inline-flex h-9 items-center rounded-full border px-3.5 text-sm font-medium transition-all duration-300 active:scale-95",
                aan
                  ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                  : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 dark:border-white/10 dark:bg-neutral-900 dark:text-white/70 dark:hover:border-white/20",
              )}
            >
              <span className={cn("grid overflow-hidden transition-[grid-template-columns,margin] duration-300", aan ? "-ml-1 mr-1.5 grid-cols-[1fr]" : "grid-cols-[0fr]")}>
                <svg viewBox="0 0 16 16" className="size-3.5 min-w-3.5" fill="none" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
