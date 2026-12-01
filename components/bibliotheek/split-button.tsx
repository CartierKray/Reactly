"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Split Button
 *
 * Eén hoofdactie met een pijltje voor de alternatieven, in een menu dat
 * soepel openvouwt. Sluit met Esc of een klik ernaast; werkt met het
 * toetsenbord.
 */

export interface SplitButtonOptie {
  label: string;
  onSelect?: () => void;
}

export interface SplitButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  label: string;
  onClick?: () => void;
  options: SplitButtonOptie[];
}

export function SplitButton({ label, onClick, options, className, ...props }: SplitButtonProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const menuId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    const buiten = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", buiten);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", buiten);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className={cn("relative inline-flex", className)} {...props}>
      <button type="button" onClick={onClick} className="inline-flex h-11 items-center rounded-l-full bg-neutral-950 pl-6 pr-4 text-sm font-medium text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200">
        {label}
      </button>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label="Meer opties"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-11 items-center rounded-r-full border-l border-white/20 bg-neutral-950 px-3 text-white transition-colors hover:bg-neutral-800 dark:border-neutral-950/15 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
      >
        <svg viewBox="0 0 16 16" className={cn("size-4 transition-transform duration-300", open && "rotate-180")} aria-hidden>
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        id={menuId}
        role="menu"
        className={cn(
          "absolute right-0 top-full z-20 mt-2 min-w-52 origin-top-right rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xl transition-all duration-200 dark:border-white/10 dark:bg-neutral-900",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        {options.map((o) => (
          <button
            key={o.label}
            type="button"
            role="menuitem"
            onClick={() => {
              o.onSelect?.();
              setOpen(false);
            }}
            className="block w-full rounded-xl px-3 py-2 text-left text-sm text-neutral-700 transition-colors hover:bg-neutral-100 focus-visible:bg-neutral-100 focus-visible:outline-none dark:text-white/80 dark:hover:bg-white/10"
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
