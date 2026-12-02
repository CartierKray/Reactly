import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Radio Group
 *
 * Keuzes als rustige rijen: de gekozen rij krijgt een donkere rand en het
 * bolletje springt erin. Gewone radio-inputs, dus prima in een formulier en
 * met de pijltjestoetsen te bedienen.
 */

export interface RadioOption {
  value: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  defaultValue?: string;
  label?: string;
  className?: string;
}

export function RadioGroup({ name, options, defaultValue, label, className }: RadioGroupProps) {
  return (
    <fieldset className={cn("grid w-full max-w-sm gap-2", className)}>
      {label && <legend className="mb-2 text-sm font-medium text-neutral-800 dark:text-white/85">{label}</legend>}
      {options.map((o) => (
        <label
          key={o.value}
          className="flex cursor-pointer items-start gap-3 rounded-xl border border-neutral-200 bg-white p-3.5 transition-colors has-[:checked]:border-neutral-900 has-[:checked]:bg-neutral-50 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 dark:border-white/10 dark:bg-neutral-900 dark:has-[:checked]:border-white/60 dark:has-[:checked]:bg-white/[0.04]"
        >
          <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
            <input
              type="radio"
              name={name}
              value={o.value}
              defaultChecked={o.value === defaultValue}
              disabled={o.disabled}
              className="peer size-5 cursor-pointer appearance-none rounded-full border border-neutral-300 bg-white transition checked:border-neutral-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neutral-900/15 disabled:cursor-not-allowed dark:border-white/25 dark:bg-neutral-900 dark:checked:border-white dark:focus-visible:ring-white/20"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute size-2.5 scale-0 rounded-full bg-neutral-950 transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] peer-checked:scale-100 dark:bg-white"
            />
          </span>
          <span className="text-sm leading-5">
            <span className="block font-medium text-neutral-900 dark:text-white">{o.label}</span>
            {o.description && <span className="mt-0.5 block text-neutral-500 dark:text-white/50">{o.description}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
