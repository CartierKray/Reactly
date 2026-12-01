"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Countdown
 *
 * Aftellen naar een datum in vier tegels (dagen, uren, minuten, seconden),
 * waarbij elk nieuw cijfer zacht op zijn plek valt. Voor lanceringen, acties
 * en webinars. Roept onComplete aan als de tijd om is.
 */

export interface CountdownProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Het moment waar naartoe wordt geteld. */
  target: Date | string | number;
  /** De vier labels. */
  labels?: [string, string, string, string];
  /** Wordt één keer aangeroepen als de tijd om is. */
  onComplete?: () => void;
  /** Klassen per tegel. */
  tileClassName?: string;
}

function rest(doel: number) {
  const ms = Math.max(0, doel - Date.now());
  const s = Math.floor(ms / 1000);
  return [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
}

export function Countdown({ target, labels = ["dagen", "uren", "minuten", "seconden"], onComplete, tileClassName, className, ...props }: CountdownProps) {
  const doel = new Date(target).getTime();
  const [stand, setStand] = React.useState<number[] | null>(null);
  const klaar = React.useRef(false);
  const callback = React.useRef(onComplete);
  callback.current = onComplete;

  React.useEffect(() => {
    const tik = () => {
      const nu = rest(doel);
      setStand(nu);
      if (!klaar.current && nu.every((n) => n === 0)) {
        klaar.current = true;
        callback.current?.();
      }
    };
    tik();
    const id = window.setInterval(tik, 1000);
    return () => window.clearInterval(id);
  }, [doel]);

  return (
    <div role="timer" aria-live="off" className={cn("grid grid-cols-4 gap-3", className)} {...props}>
      {labels.map((label, i) => {
        const waarde = stand ? String(stand[i]).padStart(2, "0") : "--";
        return (
          <div
            key={label}
            className={cn(
              "relative overflow-hidden rounded-2xl border border-neutral-200 bg-white px-3 py-4 text-center shadow-sm dark:border-white/10 dark:bg-neutral-900",
              tileClassName,
            )}
          >
            <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-neutral-900/5 dark:bg-white/5" />
            <span key={waarde} className="block text-4xl font-semibold tabular-nums tracking-tight text-neutral-950 motion-safe:animate-count-in md:text-5xl dark:text-white">
              {waarde}
            </span>
            <span className="mt-1 block text-[11px] font-medium uppercase tracking-[0.18em] text-neutral-500 dark:text-white/50">{label}</span>
          </div>
        );
      })}
    </div>
  );
}
