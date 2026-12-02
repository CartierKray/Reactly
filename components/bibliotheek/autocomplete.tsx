"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Autocomplete
 *
 * Een zoekveld dat al tijdens het typen suggesties geeft, met het stukje dat
 * overeenkomt vetgedrukt. Kies met de muis of met pijltjes en Enter; Escape
 * sluit de lijst.
 */

export interface AutocompleteProps {
  options: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  label?: string;
  placeholder?: string;
  emptyText?: string;
  /** Maximaal aantal suggesties. */
  limit?: number;
  className?: string;
}

function Markeer({ tekst, zoek }: { tekst: string; zoek: string }) {
  const i = zoek ? tekst.toLowerCase().indexOf(zoek) : -1;
  if (i < 0) return <>{tekst}</>;
  return (
    <>
      {tekst.slice(0, i)}
      <mark className="bg-transparent font-semibold text-neutral-950 dark:text-white">{tekst.slice(i, i + zoek.length)}</mark>
      {tekst.slice(i + zoek.length)}
    </>
  );
}

export function Autocomplete({ options, value, defaultValue = "", onChange, label, placeholder = "Zoek…", emptyText = "Geen resultaten", limit = 7, className }: AutocompleteProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const [actief, setActief] = React.useState(0);
  const wrap = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const tekst = value ?? eigen;
  const zoek = tekst.trim().toLowerCase();
  const lijst = (zoek ? options.filter((o) => o.toLowerCase().includes(zoek)) : options).slice(0, limit);

  React.useEffect(() => {
    if (!open) return;
    const weg = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", weg);
    return () => document.removeEventListener("pointerdown", weg);
  }, [open]);

  const zet = (v: string) => {
    if (value === undefined) setEigen(v);
    onChange?.(v);
  };
  const kies = (o: string) => {
    zet(o);
    setOpen(false);
  };

  return (
    <div ref={wrap} className={cn("relative w-full max-w-xs", className)}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">
          {label}
        </label>
      )}
      <div className="relative">
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400 dark:text-white/40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-lijst`}
          aria-autocomplete="list"
          aria-activedescendant={open && lijst[actief] ? `${id}-${actief}` : undefined}
          value={tekst}
          placeholder={placeholder}
          autoComplete="off"
          onChange={(e) => {
            zet(e.target.value);
            setActief(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
              setActief((a) => Math.min(lijst.length - 1, a + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActief((a) => Math.max(0, a - 1));
            } else if (e.key === "Enter" && open && lijst[actief]) {
              e.preventDefault();
              kies(lijst[actief]);
            } else if (e.key === "Escape") {
              setOpen(false);
            }
          }}
          className="h-11 w-full rounded-xl border border-neutral-200 bg-white pl-10 pr-3.5 text-sm text-neutral-900 shadow-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-400 focus:ring-4 focus:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900 dark:text-white dark:placeholder:text-white/35 dark:focus:border-white/25 dark:focus:ring-white/5"
        />
      </div>
      <ul
        id={`${id}-lijst`}
        role="listbox"
        className={cn(
          "absolute inset-x-0 top-full z-30 mt-2 origin-top rounded-xl border border-neutral-200 bg-white p-1 shadow-xl shadow-neutral-900/10 transition duration-200 dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/40",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        {lijst.length ? (
          lijst.map((o, i) => (
            <li
              key={o}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === actief}
              onPointerEnter={() => setActief(i)}
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => kies(o)}
              className={cn("cursor-pointer rounded-lg px-3 py-2 text-sm text-neutral-600 dark:text-white/60", i === actief && "bg-neutral-100 dark:bg-white/10")}
            >
              <Markeer tekst={o} zoek={zoek} />
            </li>
          ))
        ) : (
          <li className="px-3 py-2.5 text-sm text-neutral-500 dark:text-white/45">{emptyText}</li>
        )}
      </ul>
    </div>
  );
}
