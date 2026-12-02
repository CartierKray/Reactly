import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Bar Chart Card
 *
 * Een KPI-kaart met een staafdiagram dat bij het laden omhoog groeit, één
 * na één. De laatste staaf (of de hoogste) licht op, met het getal erboven.
 * Gewone divs, dus scherp, toegankelijk (met een tabel voor schermlezers)
 * en zonder pakketten.
 */

export interface BarChartCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  value: string;
  /** Verschil in procent. */
  delta?: number;
  data: { label: string; value: number }[];
  color?: string;
}

export function BarChartCard({ title, value, delta, data, color = "#6366f1", className, ...props }: BarChartCardProps) {
  const max = Math.max(...data.map((d) => d.value), 1);
  const hoogste = data.findIndex((d) => d.value === max);
  const omhoog = (delta ?? 0) >= 0;
  return (
    <div className={cn("w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-5 dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <p className="text-sm text-neutral-500 dark:text-white/50">{title}</p>
      <div className="mt-1 flex items-baseline gap-2">
        <p className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">{value}</p>
        {delta !== undefined && (
          <span className={cn("text-xs font-semibold", omhoog ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400")}>
            {omhoog ? "+" : "−"}
            {Math.abs(delta).toLocaleString("nl-NL")}%
          </span>
        )}
      </div>
      <div aria-hidden className="mt-6 flex h-36 items-end gap-2">
        {data.map((d, i) => (
          <div key={d.label} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
            <div className="relative flex w-full flex-1 items-end">
              <div
                className="relative w-full origin-bottom rounded-t-lg motion-safe:animate-bar-grow"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  background: i === hoogste ? color : `color-mix(in oklab, ${color} 22%, transparent)`,
                  animationDelay: `${i * 70}ms`,
                }}
              >
                {i === hoogste && (
                  <span className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-neutral-950 px-1.5 py-0.5 text-[10px] font-semibold text-white dark:bg-white dark:text-neutral-950">
                    {d.value.toLocaleString("nl-NL")}
                  </span>
                )}
              </div>
            </div>
            <span className="text-[11px] text-neutral-500 dark:text-white/45">{d.label}</span>
          </div>
        ))}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {data.map((d) => (
            <tr key={d.label}>
              <th scope="row">{d.label}</th>
              <td>{d.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
