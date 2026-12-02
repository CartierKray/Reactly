"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Calendar
 *
 * Een maandkalender om een datum te kiezen, in het Nederlands en met maandag
 * als eerste dag. Maanden schuiven in, vandaag heeft een ringetje en met de
 * pijltjestoetsen loop je door de dagen. Dagen voor minDate zijn uit.
 */

export interface CalendarProps {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date) => void;
  /** Eerste kiesbare dag. */
  minDate?: Date;
  className?: string;
}

const DAGEN = ["ma", "di", "wo", "do", "vr", "za", "zo"];
const dag = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const zelfde = (a: Date | null | undefined, b: Date | null | undefined) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const sleutel = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export function Calendar({ value, defaultValue = null, onChange, minDate, className }: CalendarProps) {
  const [eigen, setEigen] = React.useState<Date | null>(defaultValue);
  const gekozen = value !== undefined ? value : eigen;
  const [maand, setMaand] = React.useState(() => {
    const d = gekozen ?? new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [richting, setRichting] = React.useState(0);
  const [focus, setFocus] = React.useState<Date>(() => dag(gekozen ?? new Date()));
  const [vandaag, setVandaag] = React.useState<Date | null>(null);
  const raster = React.useRef<HTMLDivElement>(null);
  const toetsGebruikt = React.useRef(false);

  React.useEffect(() => setVandaag(dag(new Date())), []);

  React.useEffect(() => {
    if (!toetsGebruikt.current) return;
    raster.current?.querySelector<HTMLButtonElement>(`[data-dag="${sleutel(focus)}"]`)?.focus();
  }, [focus, maand]);

  const verschuif = (stap: number) => {
    setRichting(stap);
    setMaand((m) => new Date(m.getFullYear(), m.getMonth() + stap, 1));
  };

  const uit = (d: Date) => !!minDate && d < dag(minDate);
  const kies = (d: Date) => {
    if (uit(d)) return;
    if (value === undefined) setEigen(d);
    setFocus(d);
    onChange?.(d);
  };

  const toets = (e: React.KeyboardEvent) => {
    const stappen: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (!(e.key in stappen)) return;
    e.preventDefault();
    toetsGebruikt.current = true;
    const nieuw = new Date(focus.getFullYear(), focus.getMonth(), focus.getDate() + stappen[e.key]);
    if (nieuw.getMonth() !== maand.getMonth() || nieuw.getFullYear() !== maand.getFullYear()) {
      setRichting(nieuw > focus ? 1 : -1);
      setMaand(new Date(nieuw.getFullYear(), nieuw.getMonth(), 1));
    }
    setFocus(nieuw);
  };

  const offset = (maand.getDay() + 6) % 7;
  const cellen = Array.from({ length: 42 }, (_, i) => new Date(maand.getFullYear(), maand.getMonth(), i - offset + 1));
  const titel = maand.toLocaleDateString("nl-NL", { month: "long", year: "numeric" });

  return (
    <div className={cn("w-full max-w-[19rem] rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-neutral-950", className)}>
      <div className="flex items-center justify-between">
        <p className="pl-1 text-sm font-semibold capitalize text-neutral-950 dark:text-white" aria-live="polite">
          {titel}
        </p>
        <div className="flex gap-1">
          {[-1, 1].map((stap) => (
            <button
              key={stap}
              type="button"
              onClick={() => verschuif(stap)}
              aria-label={stap < 0 ? "Vorige maand" : "Volgende maand"}
              className="grid size-8 place-items-center rounded-lg text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white"
            >
              <svg viewBox="0 0 16 16" className={cn("size-4", stap > 0 && "rotate-180")} aria-hidden>
                <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-medium uppercase text-neutral-400 dark:text-white/35">
        {DAGEN.map((d) => (
          <span key={d} className="py-1">
            {d}
          </span>
        ))}
      </div>

      <div className="overflow-hidden">
        <div
          key={sleutel(maand)}
          ref={raster}
          role="grid"
          aria-label={titel}
          onKeyDown={toets}
          className={cn("grid grid-cols-7 gap-y-1", richting > 0 && "motion-safe:animate-cal-next", richting < 0 && "motion-safe:animate-cal-prev")}
        >
          {cellen.map((d) => {
            const binnen = d.getMonth() === maand.getMonth();
            const isGekozen = zelfde(d, gekozen);
            const isVandaag = zelfde(d, vandaag);
            const isFocus = zelfde(d, focus) || (!binnen ? false : !cellen.some((c) => zelfde(c, focus)) && d.getDate() === 1);
            return (
              <button
                key={sleutel(d)}
                type="button"
                role="gridcell"
                data-dag={sleutel(d)}
                tabIndex={isFocus ? 0 : -1}
                disabled={uit(d)}
                aria-selected={isGekozen}
                aria-label={d.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" })}
                onClick={() => {
                  toetsGebruikt.current = false;
                  kies(d);
                }}
                className={cn(
                  "mx-auto grid size-9 place-items-center rounded-full text-sm tabular-nums transition-colors duration-200 disabled:pointer-events-none disabled:opacity-25",
                  isGekozen
                    ? "bg-neutral-950 font-semibold text-white dark:bg-white dark:text-neutral-950"
                    : cn("hover:bg-neutral-100 dark:hover:bg-white/10", binnen ? "text-neutral-800 dark:text-white/85" : "text-neutral-300 dark:text-white/20"),
                  isVandaag && !isGekozen && "font-semibold ring-1 ring-inset ring-neutral-300 dark:ring-white/25",
                )}
              >
                {d.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-3 border-t border-neutral-100 pt-3 text-center text-xs text-neutral-500 dark:border-white/[0.06] dark:text-white/45">
        {gekozen ? gekozen.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long" }) : "Kies een datum"}
      </p>
    </div>
  );
}
