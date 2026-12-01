"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Choice Cards
 *
 * Keuzes als kaarten in plaats van rondjes: met icoon, titel, uitleg en een
 * vinkje dat verschijnt. Eén of meerdere tegelijk, met de juiste rollen voor
 * schermlezers en het toetsenbord.
 */

export interface ChoiceOption {
  value: string;
  title: string;
  description?: string;
  icon?: React.ReactNode;
}

export interface ChoiceCardsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options: ChoiceOption[];
  multiple?: boolean;
  defaultValue?: string[];
  onChange?: (values: string[]) => void;
  color?: string;
  label: string;
}

export function ChoiceCards({ options, multiple = false, defaultValue = [], onChange, color = "#6366f1", label, className, ...props }: ChoiceCardsProps) {
  const [gekozen, setGekozen] = React.useState<string[]>(defaultValue);
  const wissel = (v: string) => {
    const volgende = multiple ? (gekozen.includes(v) ? gekozen.filter((x) => x !== v) : [...gekozen, v]) : [v];
    setGekozen(volgende);
    onChange?.(volgende);
  };

  return (
    <div role={multiple ? "group" : "radiogroup"} aria-label={label} className={cn("grid gap-3 sm:grid-cols-2", className)} {...props}>
      {options.map((o) => {
        const aan = gekozen.includes(o.value);
        return (
          <button
            key={o.value}
            type="button"
            role={multiple ? "checkbox" : "radio"}
            aria-checked={aan}
            onClick={() => wissel(o.value)}
            className={cn(
              "relative flex items-start gap-3.5 rounded-2xl border bg-white p-4 text-left transition-all duration-300 dark:bg-neutral-950",
              aan ? "shadow-[0_16px_40px_-24px_rgba(0,0,0,0.35)]" : "border-neutral-200 hover:border-neutral-300 dark:border-white/10 dark:hover:border-white/20",
            )}
            style={aan ? { borderColor: color, boxShadow: `0 0 0 3px ${color}22` } : undefined}
          >
            {o.icon && (
              <span className="grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-300 [&>svg]:size-5" style={{ background: aan ? color : `${color}14`, color: aan ? "#fff" : color }}>
                {o.icon}
              </span>
            )}
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-neutral-950 dark:text-white">{o.title}</span>
              {o.description && <span className="mt-0.5 block text-xs leading-relaxed text-neutral-500 dark:text-white/55">{o.description}</span>}
            </span>
            <span
              aria-hidden
              className={cn("grid size-5 shrink-0 place-items-center rounded-full border transition-all duration-300", aan ? "scale-100 border-transparent text-white" : "scale-90 border-neutral-300 dark:border-white/20")}
              style={aan ? { background: color } : undefined}
            >
              {aan && (
                <svg viewBox="0 0 16 16" className="size-3" aria-hidden>
                  <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
