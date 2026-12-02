"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Multi Select
 *
 * Een keuzelijst waarin je meerdere opties aanvinkt: gekozen opties staan
 * als labels in het veld (met kruisje), de lijst heeft een zoekveld en
 * "Alles" en "Niets". Pijltjes, Enter en Escape werken.
 */

export interface MultiSelectProps {
  options: string[];
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
  label?: string;
  placeholder?: string;
  className?: string;
}

export function MultiSelect({ options, value, defaultValue = [], onChange, label, placeholder = "Kies…", className }: MultiSelectProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const [open, setOpen] = React.useState(false);
  const [zoek, setZoek] = React.useState("");
  const [actief, setActief] = React.useState(0);
  const wrap = React.useRef<HTMLDivElement>(null);
  const id = React.useId();
  const gekozen = value ?? eigen;
  const lijst = options.filter((o) => o.toLowerCase().includes(zoek.trim().toLowerCase()));

  React.useEffect(() => {
    if (!open) return;
    const weg = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", weg);
    return () => document.removeEventListener("pointerdown", weg);
  }, [open]);

  const zet = (v: string[]) => {
    if (value === undefined) setEigen(v);
    onChange?.(v);
  };
  const wissel = (o: string) => zet(gekozen.includes(o) ? gekozen.filter((x) => x !== o) : [...gekozen, o]);

  return (
    <div ref={wrap} className={cn("relative w-full max-w-sm", className)}>
      {label && <span className="mb-1.5 block text-sm font-medium text-neutral-800 dark:text-white/85">{label}</span>}
      <div
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-lijst`}
        aria-haspopup="listbox"
        tabIndex={0}
        onClick={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === "ArrowDown") {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className="flex min-h-11 cursor-pointer flex-wrap items-center gap-1.5 rounded-xl border border-neutral-200 bg-white p-1.5 pr-9 shadow-sm outline-none transition focus-visible:border-neutral-400 focus-visible:ring-4 focus-visible:ring-neutral-900/5 dark:border-white/10 dark:bg-neutral-900"
      >
        {gekozen.length === 0 && <span className="px-2 text-sm text-neutral-400 dark:text-white/40">{placeholder}</span>}
        {gekozen.map((g) => (
          <span key={g} className="inline-flex h-7 items-center gap-1 rounded-lg bg-neutral-950 pl-2.5 pr-1 text-xs font-medium text-white dark:bg-white dark:text-neutral-950">
            {g}
            <button
              type="button"
              aria-label={`Verwijder ${g}`}
              onClick={(e) => {
                e.stopPropagation();
                wissel(g);
              }}
              className="grid size-5 place-items-center rounded-md text-white/70 hover:bg-white/15 hover:text-white dark:text-neutral-950/60 dark:hover:bg-neutral-950/10 dark:hover:text-neutral-950"
            >
              <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
                <path d="M3 3l6 6M9 3 3 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </button>
          </span>
        ))}
        <svg viewBox="0 0 16 16" className={cn("absolute right-3 top-3.5 size-4 text-neutral-500 transition-transform duration-300", open && "rotate-180")} aria-hidden>
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div
        className={cn(
          "absolute inset-x-0 top-full z-30 mt-2 origin-top rounded-xl border border-neutral-200 bg-white p-1.5 shadow-xl shadow-neutral-900/10 transition duration-200 dark:border-white/10 dark:bg-neutral-900",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        <input
          value={zoek}
          onChange={(e) => {
            setZoek(e.target.value);
            setActief(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActief((a) => Math.min(lijst.length - 1, a + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActief((a) => Math.max(0, a - 1));
            } else if (e.key === "Enter" && lijst[actief]) {
              e.preventDefault();
              wissel(lijst[actief]);
            } else if (e.key === "Escape") setOpen(false);
          }}
          tabIndex={open ? 0 : -1}
          placeholder="Zoeken…"
          aria-label="Zoek in opties"
          className="mb-1 h-9 w-full rounded-lg bg-neutral-100 px-3 text-sm text-neutral-900 outline-none placeholder:text-neutral-400 dark:bg-white/[0.06] dark:text-white dark:placeholder:text-white/35"
        />
        <div className="flex justify-between px-2 py-1 text-xs">
          <button type="button" tabIndex={open ? 0 : -1} onClick={() => zet([...options])} className="font-medium text-indigo-600 dark:text-indigo-400">
            Alles
          </button>
          <button type="button" tabIndex={open ? 0 : -1} onClick={() => zet([])} className="font-medium text-neutral-500 dark:text-white/50">
            Niets
          </button>
        </div>
        <ul id={`${id}-lijst`} role="listbox" aria-multiselectable="true" className="max-h-52 overflow-y-auto">
          {lijst.map((o, i) => {
            const aan = gekozen.includes(o);
            return (
              <li
                key={o}
                role="option"
                aria-selected={aan}
                onPointerEnter={() => setActief(i)}
                onClick={() => wissel(o)}
                className={cn("flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-neutral-800 dark:text-white/85", i === actief && "bg-neutral-100 dark:bg-white/10")}
              >
                <span className={cn("grid size-4 place-items-center rounded border transition", aan ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950" : "border-neutral-300 dark:border-white/25")}>
                  {aan && (
                    <svg viewBox="0 0 16 16" className="size-3" fill="none" aria-hidden>
                      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                {o}
              </li>
            );
          })}
          {!lijst.length && <li className="px-2.5 py-2 text-sm text-neutral-500 dark:text-white/45">Niets gevonden</li>}
        </ul>
      </div>
    </div>
  );
}
