"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Search Bar
 *
 * Een zoekveld dat oplicht bij focus en meteen suggesties toont, met de
 * gezochte letters vetgedrukt. Pijltjes en Enter werken, Esc sluit. Toon een
 * sneltoets-hint met shortcut.
 */

export interface SearchBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  suggestions: string[];
  placeholder?: string;
  onSelect?: (value: string) => void;
  /** Sneltoets-hint rechts, bijvoorbeeld "⌘K". */
  shortcut?: string;
}

function Markeer({ tekst, zoek }: { tekst: string; zoek: string }) {
  const i = tekst.toLowerCase().indexOf(zoek.toLowerCase());
  if (!zoek || i < 0) return <>{tekst}</>;
  return (
    <>
      {tekst.slice(0, i)}
      <strong className="font-semibold text-neutral-950 dark:text-white">{tekst.slice(i, i + zoek.length)}</strong>
      {tekst.slice(i + zoek.length)}
    </>
  );
}

export function SearchBar({ suggestions, placeholder = "Zoeken…", onSelect, shortcut, className, ...props }: SearchBarProps) {
  const [zoek, setZoek] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const id = React.useId();
  const lijst = zoek ? suggestions.filter((s) => s.toLowerCase().includes(zoek.toLowerCase())).slice(0, 6) : suggestions.slice(0, 5);

  const kies = (s: string) => {
    setZoek(s);
    setOpen(false);
    onSelect?.(s);
  };

  return (
    <div className={cn("relative w-full", className)} {...props}>
      <div
        className={cn(
          "flex items-center gap-3 rounded-2xl border bg-white px-4 transition-all duration-300 dark:bg-neutral-950",
          open ? "border-indigo-500/60 shadow-[0_0_0_4px_rgba(99,102,241,0.12),0_20px_40px_-24px_rgba(0,0,0,0.35)]" : "border-neutral-200 dark:border-white/10",
        )}
      >
        <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-neutral-400" aria-hidden>
          <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <input
          role="combobox"
          aria-expanded={open && lijst.length > 0}
          aria-controls={id}
          aria-autocomplete="list"
          value={zoek}
          placeholder={placeholder}
          onChange={(e) => {
            setZoek(e.target.value);
            setOpen(true);
            setIndex(0);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => window.setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setIndex((i) => Math.min(lijst.length - 1, i + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setIndex((i) => Math.max(0, i - 1));
            } else if (e.key === "Enter" && lijst[index]) {
              e.preventDefault();
              kies(lijst[index]);
            } else if (e.key === "Escape") setOpen(false);
          }}
          className="h-12 w-full bg-transparent text-sm text-neutral-950 outline-none placeholder:text-neutral-400 dark:text-white"
        />
        {shortcut && <kbd className="shrink-0 rounded-md border border-neutral-200 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 dark:border-white/10 dark:text-white/50">{shortcut}</kbd>}
      </div>
      <ul
        id={id}
        role="listbox"
        className={cn(
          "absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-xl transition-all duration-200 dark:border-white/10 dark:bg-neutral-900",
          open && lijst.length ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        {lijst.map((s, i) => (
          <li
            key={s}
            role="option"
            aria-selected={i === index}
            onMouseDown={(e) => {
              e.preventDefault();
              kies(s);
            }}
            onMouseMove={() => setIndex(i)}
            className={cn("cursor-pointer rounded-xl px-3 py-2.5 text-sm text-neutral-600 dark:text-white/65", i === index && "bg-neutral-100 dark:bg-white/10")}
          >
            <Markeer tekst={s} zoek={zoek} />
          </li>
        ))}
      </ul>
    </div>
  );
}
