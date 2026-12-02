"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Menu Toggle
 *
 * Een hamburgerknop waarvan de drie streepjes in een kruisje veranderen:
 * de middelste verdwijnt, de andere draaien. Met aria-expanded, dus
 * schermlezers weten of het menu open is.
 */

export interface MenuToggleProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  open?: boolean;
  defaultOpen?: boolean;
  onChange?: (open: boolean) => void;
}

export function MenuToggle({ open, defaultOpen = false, onChange, className, ...props }: MenuToggleProps) {
  const [eigen, setEigen] = React.useState(defaultOpen);
  const aan = open ?? eigen;
  const streep = "absolute left-1/2 h-[2px] w-5 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-[cubic-bezier(0.3,1.2,0.5,1)]";
  return (
    <button
      type="button"
      aria-expanded={aan}
      aria-label={aan ? "Menu sluiten" : "Menu openen"}
      onClick={() => {
        if (open === undefined) setEigen(!aan);
        onChange?.(!aan);
      }}
      className={cn("relative size-11 rounded-full border border-neutral-200 bg-white text-neutral-950 transition hover:bg-neutral-50 dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800", className)}
      {...props}
    >
      <span aria-hidden className={cn(streep, aan ? "top-1/2 -translate-y-1/2 rotate-45" : "top-[15px]")} />
      <span aria-hidden className={cn(streep, "top-1/2 -translate-y-1/2", aan ? "scale-x-0 opacity-0" : "")} />
      <span aria-hidden className={cn(streep, aan ? "top-1/2 -translate-y-1/2 -rotate-45" : "top-[27px]")} />
    </button>
  );
}
