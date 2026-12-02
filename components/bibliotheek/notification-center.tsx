"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Notification Center
 *
 * Een belletje met een teller dat een lijst meldingen openklapt: ongelezen
 * meldingen hebben een stipje, een klik markeert er één als gelezen en
 * "Alles gelezen" ruimt de teller op. Het belletje schudt bij nieuwe
 * meldingen.
 */

export interface Melding {
  id: string;
  title: string;
  text?: string;
  time?: string;
  read?: boolean;
}

export interface NotificationCenterProps {
  items: Melding[];
  onRead?: (ids: string[]) => void;
  className?: string;
}

export function NotificationCenter({ items, onRead, className }: NotificationCenterProps) {
  const [open, setOpen] = React.useState(false);
  const [gelezen, setGelezen] = React.useState(() => new Set(items.filter((m) => m.read).map((m) => m.id)));
  const wrap = React.useRef<HTMLDivElement>(null);
  const ongelezen = items.filter((m) => !gelezen.has(m.id)).length;

  React.useEffect(() => {
    if (!open) return;
    const weg = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const toets = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", weg);
    document.addEventListener("keydown", toets);
    return () => {
      document.removeEventListener("pointerdown", weg);
      document.removeEventListener("keydown", toets);
    };
  }, [open]);

  const lees = (ids: string[]) => {
    setGelezen((g) => new Set([...g, ...ids]));
    onRead?.(ids);
  };

  return (
    <div ref={wrap} className={cn("relative inline-block", className)}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={`Meldingen${ongelezen ? `, ${ongelezen} ongelezen` : ""}`}
        onClick={() => setOpen((o) => !o)}
        className="relative grid size-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-sm transition hover:bg-neutral-50 dark:border-white/10 dark:bg-neutral-900 dark:text-white/85 dark:hover:bg-neutral-800"
      >
        <svg viewBox="0 0 24 24" className={cn("size-5 origin-top", ongelezen > 0 && "motion-safe:animate-bell-ring")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M6 9a6 6 0 1 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9M10 20a2 2 0 0 0 4 0" />
        </svg>
        {ongelezen > 0 && (
          <span className="absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-rose-500 px-1 text-[10px] font-bold tabular-nums text-white ring-2 ring-white dark:ring-neutral-950">{ongelezen}</span>
        )}
      </button>
      <div
        className={cn(
          "absolute right-0 top-full z-40 mt-3 w-80 origin-top-right overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl shadow-neutral-900/10 transition duration-200 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/40",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3 dark:border-white/[0.06]">
          <p className="text-sm font-semibold text-neutral-950 dark:text-white">Meldingen</p>
          <button type="button" disabled={!ongelezen} onClick={() => lees(items.map((m) => m.id))} className="text-xs font-medium text-indigo-600 disabled:text-neutral-400 dark:text-indigo-400 dark:disabled:text-white/30">
            Alles gelezen
          </button>
        </div>
        <ul className="max-h-80 overflow-y-auto">
          {items.map((m) => {
            const nieuw = !gelezen.has(m.id);
            return (
              <li key={m.id}>
                <button type="button" onClick={() => lees([m.id])} className="flex w-full gap-3 px-4 py-3 text-left transition hover:bg-neutral-50 dark:hover:bg-white/[0.04]">
                  <span className={cn("mt-1.5 size-2 shrink-0 rounded-full", nieuw ? "bg-indigo-500" : "bg-transparent")} />
                  <span className="min-w-0 flex-1">
                    <span className={cn("block text-sm", nieuw ? "font-semibold text-neutral-950 dark:text-white" : "text-neutral-700 dark:text-white/70")}>{m.title}</span>
                    {m.text && <span className="mt-0.5 block text-xs text-neutral-500 dark:text-white/45">{m.text}</span>}
                  </span>
                  {m.time && <span className="shrink-0 text-[11px] text-neutral-400 dark:text-white/35">{m.time}</span>}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
