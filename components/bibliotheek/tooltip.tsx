"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Tooltip
 *
 * Een tooltip die met een kleine vertraging zacht invliegt, boven, onder,
 * links of rechts van het element, met een pijltje. Werkt bij hover én bij
 * focus met het toetsenbord.
 */

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "left" | "right";
  /** Vertraging in ms. */
  delay?: number;
  className?: string;
}

const PLEK = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2",
  left: "right-full top-1/2 mr-2 -translate-y-1/2",
  right: "left-full top-1/2 ml-2 -translate-y-1/2",
};
const VAN = { top: "translate-y-1", bottom: "-translate-y-1", left: "translate-x-1", right: "-translate-x-1" };
const PIJL = {
  top: "left-1/2 top-full -translate-x-1/2 -translate-y-1/2",
  bottom: "left-1/2 bottom-full -translate-x-1/2 translate-y-1/2",
  left: "top-1/2 left-full -translate-x-1/2 -translate-y-1/2",
  right: "top-1/2 right-full translate-x-1/2 -translate-y-1/2",
};

export function Tooltip({ content, children, side = "top", delay = 120, className }: TooltipProps) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<number | null>(null);
  const id = React.useId();
  const toon = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), delay);
  };
  const verberg = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpen(false);
  };

  return (
    <span className={cn("relative inline-flex", className)} onPointerEnter={toon} onPointerLeave={verberg} onFocus={toon} onBlur={verberg} aria-describedby={open ? id : undefined}>
      {children}
      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute z-40 whitespace-nowrap rounded-lg bg-neutral-950 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg transition-all duration-200 dark:bg-white dark:text-neutral-950",
          PLEK[side],
          open ? "visible opacity-100" : cn("invisible opacity-0", VAN[side]),
        )}
      >
        {content}
        <span aria-hidden className={cn("absolute size-2 rotate-45 bg-inherit", PIJL[side])} />
      </span>
    </span>
  );
}
