import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Ticket Card
 *
 * Een toegangskaartje voor een evenement: links de gegevens, rechts een
 * afscheurstrook met stoel en barcode, gescheiden door een geperforeerde
 * lijn met halve rondjes. De barcode wordt uit de code berekend. Puur CSS.
 */

export interface TicketCardProps extends React.HTMLAttributes<HTMLDivElement> {
  event: string;
  date: string;
  time?: string;
  venue?: string;
  seat?: string;
  /** Code onder de barcode. */
  code: string;
  color?: string;
}

function streepjes(code: string) {
  let h = 2166136261;
  const uit: number[] = [];
  for (let i = 0; i < 34; i++) {
    h ^= code.charCodeAt(i % Math.max(1, code.length)) + i;
    h = Math.imul(h, 16777619) >>> 0;
    uit.push(1 + (h % 3));
  }
  return uit;
}

const rand = (x: string, y: string) => `radial-gradient(circle at ${x} ${y}, transparent 11px, #000 11.5px)`;
const LINKS = `${rand("100%", "0")} top / 100% 51% no-repeat, ${rand("100%", "100%")} bottom / 100% 51% no-repeat`;
const RECHTS = `${rand("0", "0")} top / 100% 51% no-repeat, ${rand("0", "100%")} bottom / 100% 51% no-repeat`;

export function TicketCard({ event, date, time, venue, seat, code, color = "#6366f1", className, style, ...props }: TicketCardProps) {
  return (
    <div
      className={cn("flex w-full max-w-md text-neutral-950 drop-shadow-xl dark:text-white", className)}
      style={style}
      {...props}
    >
      <div
        className="relative flex-1 overflow-hidden rounded-l-3xl bg-white p-6 dark:bg-neutral-900"
        style={{ mask: LINKS }}
      >
        <div aria-hidden className="absolute -right-10 -top-10 size-40 rounded-full opacity-20 blur-2xl" style={{ background: color }} />
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color }}>
          Toegangsbewijs
        </p>
        <p className="mt-2 text-2xl font-semibold leading-tight tracking-tight">{event}</p>
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div>
            <dt className="text-xs text-neutral-500 dark:text-white/45">Datum</dt>
            <dd className="font-medium">{date}</dd>
          </div>
          {time && (
            <div>
              <dt className="text-xs text-neutral-500 dark:text-white/45">Tijd</dt>
              <dd className="font-medium">{time}</dd>
            </div>
          )}
          {venue && (
            <div className="col-span-2">
              <dt className="text-xs text-neutral-500 dark:text-white/45">Locatie</dt>
              <dd className="font-medium">{venue}</dd>
            </div>
          )}
        </dl>
      </div>
      <div className="relative w-px bg-[repeating-linear-gradient(to_bottom,transparent_0_6px,rgb(212_212_212)_6px_12px)] dark:bg-[repeating-linear-gradient(to_bottom,transparent_0_6px,rgb(64_64_64)_6px_12px)]" />
      <div
        className="flex w-32 flex-col items-center justify-between rounded-r-3xl bg-white p-5 dark:bg-neutral-900"
        style={{ mask: RECHTS }}
      >
        {seat && (
          <div className="text-center">
            <p className="text-xs text-neutral-500 dark:text-white/45">Stoel</p>
            <p className="text-2xl font-semibold tracking-tight">{seat}</p>
          </div>
        )}
        <div className="w-full">
          <div aria-hidden className="flex h-14 items-stretch justify-center gap-[2px]">
            {streepjes(code).map((b, i) => (
              <span key={i} className="bg-current" style={{ width: b }} />
            ))}
          </div>
          <p className="mt-1.5 text-center font-mono text-[10px] tracking-widest text-neutral-500 dark:text-white/45">{code}</p>
        </div>
      </div>
    </div>
  );
}
