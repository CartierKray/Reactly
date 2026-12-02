import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Progress Ring
 *
 * Een cirkel die zich vult tot de waarde, met het getal dat in het midden
 * meetelt. Puur CSS (een geregistreerde @property telt mee), dus ook als
 * servercomponent en zonder JavaScript.
 */

export interface ProgressRingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Van 0 tot 100. */
  value: number;
  /** Doorsnede in px. */
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}

export function ProgressRing({ value, size = 140, strokeWidth = 10, color = "#6366f1", label, className, style, ...props }: ProgressRingProps) {
  const v = Math.round(Math.min(100, Math.max(0, value)));
  const dikte = (strokeWidth * 100) / size;
  const r = 50 - dikte / 2;

  return (
    <div
      role="img"
      aria-label={`${label ? `${label}: ` : ""}${v}%`}
      className={cn("relative inline-grid place-items-center", className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    >
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full -rotate-90" aria-hidden>
        <circle cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeWidth={dikte} className="text-neutral-200 dark:text-white/10" />
        <circle
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={dikte}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray="100"
          style={{ strokeDashoffset: 100 - v }}
          className="motion-safe:animate-ring-fill"
        />
      </svg>
      <div aria-hidden className="text-center leading-none" style={{ fontSize: size * 0.22 }}>
        <span
          className="font-semibold tabular-nums tracking-tight text-neutral-950 [counter-reset:ring-num_var(--ring-num)] after:content-[counter(ring-num)] motion-safe:animate-ring-count dark:text-white"
          style={{ ["--ring-num" as string]: v }}
        />
        <span className="text-[0.5em] font-medium text-neutral-400 dark:text-white/45">%</span>
        {label && <span className="mt-1.5 block text-[0.3em] font-medium text-neutral-500 dark:text-white/55">{label}</span>}
      </div>
    </div>
  );
}
