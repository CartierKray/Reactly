import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Expand Button
 *
 * Een rond icoonknopje dat bij hover of focus uitschuift tot een knop met
 * tekst. Handig in werkbalken waar ruimte schaars is. Puur CSS.
 */

export interface ExpandButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label: string;
}

export function ExpandButton({ icon, label, className, ...props }: ExpandButtonProps) {
  const zacht = "duration-500 ease-[cubic-bezier(0.3,1,0.3,1)]";
  return (
    <button
      aria-label={label}
      className={cn(
        "group inline-flex h-11 items-center rounded-full bg-neutral-950 px-3 text-sm font-semibold text-white shadow-md transition-[padding,background-color] hover:pr-5 focus-visible:pr-5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-neutral-900/20 dark:bg-white dark:text-neutral-950 dark:focus-visible:ring-white/25 [&_svg]:size-5",
        zacht,
        className,
      )}
      {...props}
    >
      <span className="grid size-5 shrink-0 place-items-center">{icon}</span>
      <span aria-hidden className={cn("grid grid-cols-[0fr] transition-[grid-template-columns] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]", zacht)}>
        <span className="overflow-hidden">
          <span className="block whitespace-nowrap pl-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">{label}</span>
        </span>
      </span>
    </button>
  );
}
