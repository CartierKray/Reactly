import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Icon Button
 *
 * Een ronde iconenknop met een tooltip die bij hover of focus verschijnt en
 * een ring die zacht oplicht. Altijd met een toegankelijke naam. Puur CSS.
 */

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Naam voor schermlezers en de tooltip. */
  label: string;
  variant?: "solid" | "outline" | "ghost";
}

export function IconButton({ label, variant = "outline", className, children, ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "group/icon relative grid size-11 place-items-center rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/25 [&>svg]:size-[18px]",
        variant === "solid" && "bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950",
        variant === "outline" && "border border-neutral-200 text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 hover:shadow-[0_0_0_4px_rgba(99,102,241,0.1)] dark:border-white/15 dark:text-white/80 dark:hover:bg-white/5",
        variant === "ghost" && "text-neutral-600 hover:bg-neutral-100 dark:text-white/70 dark:hover:bg-white/10",
        className,
      )}
      {...props}
    >
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-neutral-950 px-2.5 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-all duration-200 group-hover/icon:translate-y-0 group-hover/icon:opacity-100 group-focus-visible/icon:translate-y-0 group-focus-visible/icon:opacity-100 dark:bg-white dark:text-neutral-950"
      >
        {label}
      </span>
    </button>
  );
}
