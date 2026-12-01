"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Rating
 *
 * Een sterrenbeoordeling om in te vullen: sterren lichten op onder je muis,
 * springen even bij een klik, en werken met pijltjestoetsen. Of alleen-lezen
 * om een score te tonen.
 */

export interface RatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  max?: number;
  readOnly?: boolean;
  color?: string;
  /** Maat van een ster in px. */
  size?: number;
}

export function Rating({ value, defaultValue = 0, onChange, max = 5, readOnly = false, color = "#f59e0b", size = 28, className, ...props }: RatingProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const [zweef, setZweef] = React.useState<number | null>(null);
  const [sprong, setSprong] = React.useState<number | null>(null);
  const stand = value ?? eigen;
  const toon = zweef ?? stand;
  const kies = (n: number) => {
    if (readOnly) return;
    if (value === undefined) setEigen(n);
    onChange?.(n);
    setSprong(n);
    window.setTimeout(() => setSprong(null), 400);
  };

  return (
    <div
      role={readOnly ? "img" : "radiogroup"}
      aria-label={readOnly ? `${stand} van ${max} sterren` : "Beoordeling"}
      className={cn("inline-flex gap-1", className)}
      onPointerLeave={() => setZweef(null)}
      onKeyDown={(e) => {
        if (readOnly) return;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") kies(Math.min(max, stand + 1));
        if (e.key === "ArrowLeft" || e.key === "ArrowDown") kies(Math.max(1, stand - 1));
      }}
      {...props}
    >
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1;
        const aan = n <= toon;
        return (
          <button
            key={n}
            type="button"
            role={readOnly ? undefined : "radio"}
            aria-checked={readOnly ? undefined : n === stand}
            aria-label={`${n} ${n === 1 ? "ster" : "sterren"}`}
            tabIndex={readOnly ? -1 : n === (stand || 1) ? 0 : -1}
            disabled={readOnly}
            onPointerEnter={() => !readOnly && setZweef(n)}
            onClick={() => kies(n)}
            className={cn("transition-transform duration-200 disabled:cursor-default", !readOnly && "hover:scale-110", sprong === n && "scale-125")}
          >
            <svg viewBox="0 0 24 24" style={{ width: size, height: size }} aria-hidden>
              <path
                d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z"
                fill={aan ? color : "currentColor"}
                className={cn("transition-colors duration-200", !aan && "text-neutral-200 dark:text-white/15")}
              />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
