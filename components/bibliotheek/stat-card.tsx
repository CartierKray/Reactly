import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Stat Card
 *
 * Een KPI-kaart met label, getal, verschil (groen of rood) en een sparkline
 * die zichzelf tekent. Geef een reeks getallen mee; de lijn wordt vloeiend
 * en schaalt mee. Puur SVG en CSS, ook als servercomponent.
 */

export interface StatCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  label: string;
  /** Het getal, al opgemaakt (of bijvoorbeeld een NumberTicker). */
  value: React.ReactNode;
  /** Verschil in procent, bijvoorbeeld 12.4 of -3. */
  delta?: number;
  /** Tekst na het verschil. */
  deltaLabel?: string;
  /** De reeks voor de sparkline (minstens twee getallen). */
  data: number[];
  /** Kleur van de lijn. */
  color?: string;
}

/** Een vloeiende lijn door de punten (cardinal spline naar Bézier). */
function lijn(punten: [number, number][]) {
  if (punten.length < 2) return "";
  let d = `M${punten[0][0]},${punten[0][1]}`;
  for (let i = 0; i < punten.length - 1; i++) {
    const [x0, y0] = punten[Math.max(0, i - 1)];
    const [x1, y1] = punten[i];
    const [x2, y2] = punten[i + 1];
    const [x3, y3] = punten[Math.min(punten.length - 1, i + 2)];
    const t = 0.18;
    d += ` C${x1 + (x2 - x0) * t},${y1 + (y2 - y0) * t} ${x2 - (x3 - x1) * t},${y2 - (y3 - y1) * t} ${x2},${y2}`;
  }
  return d;
}

export function StatCard({ label, value, delta, deltaLabel = "t.o.v. vorige periode", data, color = "#10b981", className, ...props }: StatCardProps) {
  const id = `stat-${React.useId().replace(/:/g, "")}`;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const punten = data.map((v, i): [number, number] => [(i / Math.max(1, data.length - 1)) * 100, 34 - ((v - min) / (max - min || 1)) * 28]);
  const d = lijn(punten);
  const omhoog = (delta ?? 0) >= 0;

  return (
    <div
      className={cn("relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-neutral-950", className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-neutral-500 dark:text-white/55">{label}</p>
        {delta !== undefined && (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold",
              omhoog ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-red-500/10 text-red-600 dark:text-red-400",
            )}
          >
            <svg viewBox="0 0 12 12" className={cn("size-3", !omhoog && "rotate-180")} aria-hidden>
              <path d="M6 2.5v7M6 2.5 2.8 5.7M6 2.5l3.2 3.2" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {Math.abs(delta).toLocaleString("nl-NL", { maximumFractionDigits: 1 })}%
          </span>
        )}
      </div>
      <div className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">{value}</div>
      {delta !== undefined && <p className="mt-1 text-xs text-neutral-500 dark:text-white/45">{deltaLabel}</p>}

      <svg viewBox="0 0 100 36" preserveAspectRatio="none" className="mt-5 h-20 w-full overflow-visible" aria-hidden>
        <defs>
          <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L100,36 L0,36 Z`} fill={`url(#${id})`} className="motion-safe:animate-stat-fade" />
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray="1"
          className="motion-safe:animate-stat-draw"
        />
      </svg>
    </div>
  );
}
