"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Dropdown Menu
 *
 * Een menu dat soepel openvouwt onder een knop, met iconen, sneltoetsen,
 * scheidingslijnen en een rode actie. Pijltjestoetsen, Enter en Esc werken;
 * sluit bij een klik ernaast.
 */

export interface DropdownItem {
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  danger?: boolean;
  onSelect?: () => void;
}

export interface DropdownMenuProps {
  /** De inhoud van de knop. */
  trigger: React.ReactNode;
  /** Groepen; tussen groepen komt een lijn. */
  groups: DropdownItem[][];
  align?: "start" | "end";
  className?: string;
}

export function DropdownMenu({ trigger, groups, align = "start", className }: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);
  const menu = React.useRef<HTMLDivElement>(null);
  const id = React.useId();

  React.useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLButtonElement>("[role=menuitem]")?.focus();
    const buiten = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", buiten);
    return () => document.removeEventListener("pointerdown", buiten);
  }, [open]);

  const toets = (e: React.KeyboardEvent) => {
    const knoppen = Array.from(menu.current?.querySelectorAll<HTMLButtonElement>("[role=menuitem]") ?? []);
    const i = knoppen.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      knoppen[(i + 1) % knoppen.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      knoppen[(i - 1 + knoppen.length) % knoppen.length]?.focus();
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={ref} className={cn("relative inline-block", className)} onKeyDown={toets}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-800 transition-colors hover:bg-neutral-50 dark:border-white/15 dark:bg-neutral-900 dark:text-white/85 dark:hover:bg-neutral-800"
      >
        {trigger}
        <svg viewBox="0 0 16 16" className={cn("size-4 transition-transform duration-300", open && "rotate-180")} aria-hidden>
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        ref={menu}
        id={id}
        role="menu"
        className={cn(
          "absolute top-full z-30 mt-2 w-60 rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.3)] transition-all duration-200 ease-out dark:border-white/10 dark:bg-neutral-900",
          align === "end" ? "right-0 origin-top-right" : "left-0 origin-top-left",
          open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-1 scale-95 opacity-0",
        )}
      >
        {groups.map((groep, g) => (
          <div key={g} className={cn(g > 0 && "mt-1.5 border-t border-neutral-200 pt-1.5 dark:border-white/10")}>
            {groep.map((it) => (
              <button
                key={it.label}
                type="button"
                role="menuitem"
                tabIndex={-1}
                onClick={() => {
                  it.onSelect?.();
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm outline-none transition-colors [&_svg]:size-4",
                  it.danger ? "text-red-600 hover:bg-red-50 focus:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10 dark:focus:bg-red-500/10" : "text-neutral-700 hover:bg-neutral-100 focus:bg-neutral-100 dark:text-white/80 dark:hover:bg-white/10 dark:focus:bg-white/10",
                )}
              >
                {it.icon && <span className="text-current opacity-70">{it.icon}</span>}
                <span className="flex-1">{it.label}</span>
                {it.shortcut && <kbd className="text-xs text-neutral-400 dark:text-white/40">{it.shortcut}</kbd>}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
