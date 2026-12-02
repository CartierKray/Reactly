import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Progress Bar
 *
 * Een voortgangsbalk met label en percentage, die zich soepel vult. Zonder
 * waarde loopt er een balkje heen en weer (onbepaald), met striped bewegen
 * schuine strepen erover. Met de juiste ARIA voor schermlezers. Puur CSS.
 */

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Van 0 tot 100; leeg is onbepaald. */
  value?: number;
  label?: string;
  color?: string;
  striped?: boolean;
  size?: "sm" | "md";
}

export function ProgressBar({ value, label, color = "#6366f1", striped = false, size = "md", className, ...props }: ProgressBarProps) {
  const onbepaald = value === undefined;
  const v = onbepaald ? 0 : Math.min(100, Math.max(0, value));
  return (
    <div className={cn("w-full", className)} {...props}>
      {(label || !onbepaald) && (
        <div className="mb-2 flex items-baseline justify-between text-sm">
          {label && <span className="font-medium text-neutral-800 dark:text-white/85">{label}</span>}
          {!onbepaald && <span className="tabular-nums text-neutral-500 dark:text-white/50">{Math.round(v)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={onbepaald ? undefined : Math.round(v)}
        className={cn("relative overflow-hidden rounded-full bg-neutral-200/80 dark:bg-white/10", size === "sm" ? "h-1.5" : "h-2.5")}
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-700 ease-out", onbepaald && "absolute w-2/5 motion-safe:animate-progress-onbepaald", striped && "motion-safe:animate-progress-strepen")}
          style={{
            width: onbepaald ? undefined : `${v}%`,
            backgroundColor: color,
            backgroundImage: striped ? "linear-gradient(45deg, rgba(255,255,255,0.22) 25%, transparent 25%, transparent 50%, rgba(255,255,255,0.22) 50%, rgba(255,255,255,0.22) 75%, transparent 75%)" : undefined,
            backgroundSize: striped ? "16px 16px" : undefined,
          }}
        />
      </div>
    </div>
  );
}
