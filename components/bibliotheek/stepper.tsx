"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Stepper
 *
 * Een voortgangsbalk in stappen: afgeronde stappen krijgen een vinkje, de
 * lijn vult zich mee en de huidige stap licht op. Voor formulieren,
 * onboarding en checkouts. Klikbaar als je onStepClick meegeeft.
 */

export interface StepperProps extends React.HTMLAttributes<HTMLOListElement> {
  steps: string[];
  /** Huidige stap, vanaf 0. */
  current: number;
  onStepClick?: (index: number) => void;
  color?: string;
}

export function Stepper({ steps, current, onStepClick, color = "#6366f1", className, ...props }: StepperProps) {
  const voortgang = steps.length > 1 ? Math.min(1, current / (steps.length - 1)) : 0;
  return (
    <ol className={cn("relative flex w-full justify-between", className)} {...props}>
      <span aria-hidden className="absolute left-4 right-4 top-4 h-0.5 -translate-y-1/2 rounded-full bg-neutral-200 dark:bg-white/10" />
      <span
        aria-hidden
        className="absolute left-4 top-4 h-0.5 -translate-y-1/2 rounded-full transition-[width] duration-700 ease-[cubic-bezier(.2,.75,.2,1)]"
        style={{ width: `calc((100% - 2rem) * ${voortgang})`, background: color }}
      />
      {steps.map((s, i) => {
        const klaar = i < current;
        const nu = i === current;
        return (
          <li key={s} className="relative flex flex-col items-center">
            <button
              type="button"
              disabled={!onStepClick}
              onClick={() => onStepClick?.(i)}
              aria-current={nu ? "step" : undefined}
              className={cn(
                "grid size-8 place-items-center rounded-full border-2 bg-white text-xs font-semibold transition-all duration-500 disabled:cursor-default dark:bg-neutral-950",
                klaar || nu ? "text-white" : "border-neutral-200 text-neutral-400 dark:border-white/15 dark:text-white/40",
              )}
              style={klaar || nu ? { background: color, borderColor: color, boxShadow: nu ? `0 0 0 6px ${color}26` : undefined } : undefined}
            >
              {klaar ? (
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                i + 1
              )}
            </button>
            <span className={cn("mt-2 text-xs font-medium", nu ? "text-neutral-950 dark:text-white" : "text-neutral-500 dark:text-white/45")}>{s}</span>
          </li>
        );
      })}
    </ol>
  );
}
