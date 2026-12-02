"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Pagination
 *
 * Paginanummers met een donker blokje dat naar de gekozen pagina glijdt.
 * Altijd zeven plekken (met "…" waar nodig), dus de rij springt niet heen
 * en weer terwijl je bladert.
 */

export interface PaginationProps {
  total: number;
  page?: number;
  defaultPage?: number;
  onChange?: (page: number) => void;
  className?: string;
}

/** Zeven plekken: eerste, laatste, de huidige en zijn buren; null is "…". */
export function paginaReeks(huidig: number, totaal: number): (number | null)[] {
  if (totaal <= 7) return Array.from({ length: totaal }, (_, i) => i + 1);
  if (huidig <= 4) return [1, 2, 3, 4, 5, null, totaal];
  if (huidig >= totaal - 3) return [1, null, totaal - 4, totaal - 3, totaal - 2, totaal - 1, totaal];
  return [1, null, huidig - 1, huidig, huidig + 1, null, totaal];
}

function Pijl({ volgende, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { volgende?: boolean }) {
  return (
    <button
      type="button"
      aria-label={volgende ? "Volgende pagina" : "Vorige pagina"}
      className="grid size-9 place-items-center rounded-xl text-neutral-600 transition hover:bg-neutral-100 disabled:pointer-events-none disabled:opacity-30 dark:text-white/60 dark:hover:bg-white/10"
      {...props}
    >
      <svg viewBox="0 0 16 16" className={cn("size-4", volgende && "rotate-180")} aria-hidden>
        <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

export function Pagination({ total, page, defaultPage = 1, onChange, className }: PaginationProps) {
  const [eigen, setEigen] = React.useState(defaultPage);
  const huidig = Math.min(total, Math.max(1, page ?? eigen));
  const reeks = paginaReeks(huidig, total);
  const plek = reeks.indexOf(huidig);

  const zet = (p: number) => {
    const k = Math.min(total, Math.max(1, p));
    if (page === undefined) setEigen(k);
    onChange?.(k);
  };

  return (
    <nav aria-label="Paginering" className={cn("inline-flex items-center gap-1", className)}>
      <Pijl onClick={() => zet(huidig - 1)} disabled={huidig <= 1} />
      <div className="relative flex gap-1">
        <span
          aria-hidden
          className="absolute left-0 top-0 size-9 rounded-xl bg-neutral-950 shadow-md transition-transform duration-300 ease-[cubic-bezier(0.3,1.25,0.5,1)] dark:bg-white"
          style={{ transform: `translateX(${plek * 40}px)` }}
        />
        {reeks.map((p, i) =>
          p === null ? (
            <span key={`gat-${i}`} aria-hidden className="grid size-9 place-items-center text-sm text-neutral-400 dark:text-white/35">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => zet(p)}
              aria-label={`Pagina ${p}`}
              aria-current={p === huidig ? "page" : undefined}
              className={cn(
                "relative grid size-9 place-items-center rounded-xl text-sm font-medium tabular-nums transition-colors duration-300",
                p === huidig ? "text-white dark:text-neutral-950" : "text-neutral-600 hover:bg-neutral-100 dark:text-white/60 dark:hover:bg-white/10",
              )}
            >
              {p}
            </button>
          ),
        )}
      </div>
      <Pijl volgende onClick={() => zet(huidig + 1)} disabled={huidig >= total} />
    </nav>
  );
}
