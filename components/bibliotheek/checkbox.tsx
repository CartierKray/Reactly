import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Checkbox
 *
 * Een gewone checkbox, maar met een vinkje dat zichzelf tekent en een vakje
 * dat even indrukt. Het blijft een echte input: werkt in formulieren, met het
 * toetsenbord en zonder JavaScript.
 */

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
  description?: React.ReactNode;
}

export function Checkbox({ label, description, className, ...props }: CheckboxProps) {
  return (
    <label className={cn("flex cursor-pointer select-none items-start gap-3", className)}>
      <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
        <input
          type="checkbox"
          className="peer size-5 cursor-pointer appearance-none rounded-md border border-neutral-300 bg-white transition-all duration-200 checked:border-neutral-950 checked:bg-neutral-950 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neutral-900/15 active:scale-90 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/25 dark:bg-neutral-900 dark:checked:border-white dark:checked:bg-white dark:focus-visible:ring-white/20"
          {...props}
        />
        <svg
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          className="pointer-events-none absolute size-3.5 text-white transition-[clip-path] duration-300 ease-out [clip-path:inset(0_100%_0_0)] peer-checked:[clip-path:inset(0)] dark:text-neutral-950"
        >
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="text-sm leading-5">
        <span className="font-medium text-neutral-900 dark:text-white">{label}</span>
        {description && <span className="mt-0.5 block text-neutral-500 dark:text-white/50">{description}</span>}
      </span>
    </label>
  );
}
