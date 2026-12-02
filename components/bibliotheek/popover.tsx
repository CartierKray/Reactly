"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Popover
 *
 * Een klein paneel dat bij een klik naast een knop opent, met een pijltje
 * ernaartoe. Voor uitleg, een snel formulier of instellingen. Sluit met
 * Escape of door ernaast te klikken, en zet de focus terug op de knop.
 */

export interface PopoverProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom";
  align?: "start" | "center" | "end";
  className?: string;
}

const UITLIJNING = { start: "left-0", center: "left-1/2 -translate-x-1/2", end: "right-0" };
const PIJL = { start: "left-5", center: "left-1/2 -translate-x-1/2", end: "right-5" };

export function Popover({ trigger, children, side = "bottom", align = "center", className }: PopoverProps) {
  const [open, setOpen] = React.useState(false);
  const wrap = React.useRef<HTMLDivElement>(null);
  const knop = React.useRef<HTMLButtonElement>(null);
  const paneel = React.useRef<HTMLDivElement>(null);
  const id = React.useId();

  React.useEffect(() => {
    if (!open) return;
    paneel.current?.focus();
    const weg = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const toets = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        knop.current?.focus();
      }
    };
    document.addEventListener("pointerdown", weg);
    document.addEventListener("keydown", toets);
    return () => {
      document.removeEventListener("pointerdown", weg);
      document.removeEventListener("keydown", toets);
    };
  }, [open]);

  return (
    <div ref={wrap} className={cn("relative inline-block", className)}>
      <button
        ref={knop}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-10 items-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-900 shadow-sm transition hover:bg-neutral-50 dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:hover:bg-neutral-800"
      >
        {trigger}
      </button>
      <div
        ref={paneel}
        id={id}
        role="dialog"
        tabIndex={-1}
        className={cn(
          "absolute z-40 w-72 rounded-2xl border border-neutral-200 bg-white p-4 text-sm text-neutral-700 shadow-2xl shadow-neutral-900/10 outline-none transition duration-200 dark:border-white/10 dark:bg-neutral-900 dark:text-white/75 dark:shadow-black/40",
          UITLIJNING[align],
          side === "bottom" ? "top-full mt-3 origin-top" : "bottom-full mb-3 origin-bottom",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        <span aria-hidden className={cn("absolute size-3 rotate-45 border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-900", PIJL[align], side === "bottom" ? "-top-1.5 border-l border-t" : "-bottom-1.5 border-b border-r")} />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
