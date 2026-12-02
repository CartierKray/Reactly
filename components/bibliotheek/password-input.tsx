"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Password Input
 *
 * Een wachtwoordveld met een oogje om het te tonen en een sterktemeter die
 * meekleurt: vier balkjes en één woord. Telt lengte, hoofd- en kleine
 * letters, cijfers en tekens.
 */

export interface PasswordInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  /** Toon de sterktemeter onder het veld. */
  meter?: boolean;
}

const NIVEAUS = [
  { woord: "Te kort", kleur: "bg-red-500" },
  { woord: "Zwak", kleur: "bg-red-500" },
  { woord: "Redelijk", kleur: "bg-amber-500" },
  { woord: "Goed", kleur: "bg-sky-500" },
  { woord: "Sterk", kleur: "bg-emerald-500" },
];

/** Sterkte van 0 (te kort) tot 4 (sterk). */
export function wachtwoordSterkte(w: string) {
  if (w.length < 6) return 0;
  const punten = 1 + Number(w.length >= 10) + Number(/[a-z]/.test(w) && /[A-Z]/.test(w)) + Number(/\d/.test(w)) + Number(/[^A-Za-z0-9]/.test(w));
  return Math.min(4, punten);
}

export function PasswordInput({ label = "Wachtwoord", meter = true, className, id, value, defaultValue, onChange, ...props }: PasswordInputProps) {
  const eigenId = React.useId();
  const veldId = id ?? eigenId;
  const [zichtbaar, setZichtbaar] = React.useState(false);
  const [eigen, setEigen] = React.useState(String(defaultValue ?? ""));
  const tekst = value !== undefined ? String(value) : eigen;
  const niveau = wachtwoordSterkte(tekst);

  return (
    <div className={cn("w-full max-w-sm", className)}>
      <label htmlFor={veldId} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
        {label}
      </label>
      <div className="relative">
        <input
          id={veldId}
          type={zichtbaar ? "text" : "password"}
          value={value}
          defaultValue={defaultValue}
          onChange={(e) => {
            setEigen(e.target.value);
            onChange?.(e);
          }}
          autoComplete="new-password"
          aria-describedby={meter ? `${veldId}-sterkte` : undefined}
          className="h-11 w-full rounded-xl border border-neutral-200 bg-white pl-3.5 pr-12 text-sm text-neutral-900 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/25 dark:focus:ring-white/5"
          {...props}
        />
        <button
          type="button"
          onClick={() => setZichtbaar((z) => !z)}
          aria-label={zichtbaar ? "Verberg wachtwoord" : "Toon wachtwoord"}
          aria-pressed={zichtbaar}
          className="absolute right-1.5 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
            <circle cx="12" cy="12" r="2.8" />
            <path
              d="M4 4l16 16"
              pathLength={1}
              strokeDasharray="1"
              className={cn("transition-[stroke-dashoffset] duration-300", zichtbaar ? "[stroke-dashoffset:0]" : "[stroke-dashoffset:1]")}
            />
          </svg>
        </button>
      </div>
      {meter && (
        <div id={`${veldId}-sterkte`} className="mt-2.5" aria-live="polite">
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={cn("h-1 flex-1 rounded-full transition-colors duration-300", i <= niveau ? NIVEAUS[niveau].kleur : "bg-neutral-200 dark:bg-white/10")}
              />
            ))}
          </div>
          <p className="mt-1.5 text-xs text-neutral-500 dark:text-white/50">{tekst ? NIVEAUS[niveau].woord : "Minstens 6 tekens"}</p>
        </div>
      )}
    </div>
  );
}
