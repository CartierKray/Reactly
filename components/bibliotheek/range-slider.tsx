"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Range Slider
 *
 * Een schuifregelaar met een gevulde baan, een greep die groeit bij gebruik
 * en een waardeballon erboven. Gebouwd op de echte <input type="range">, dus
 * toegankelijk en met het toetsenbord te bedienen.
 */

export interface RangeSliderProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Opmaak van de waarde in de ballon. */
  format?: (value: number) => string;
  color?: string;
  label: string;
}

export function RangeSlider({ value, defaultValue = 50, onValueChange, min = 0, max = 100, step = 1, format = (v) => String(v), color = "#6366f1", label, className, ...props }: RangeSliderProps) {
  const [eigen, setEigen] = React.useState(defaultValue);
  const [actief, setActief] = React.useState(false);
  const stand = value ?? eigen;
  const deel = ((stand - min) / (max - min)) * 100;

  return (
    <div className={cn("relative w-full pt-10", className)}>
      <span
        aria-hidden
        className={cn("absolute top-0 -translate-x-1/2 rounded-lg px-2.5 py-1 text-xs font-semibold text-white shadow-lg transition-transform duration-200", actief ? "-translate-y-1 scale-110" : "")}
        style={{ left: `calc(${deel}% + ${(0.5 - deel / 100) * 20}px)`, background: color }}
      >
        {format(stand)}
        <span className="absolute left-1/2 top-full size-2 -translate-x-1/2 -translate-y-1 rotate-45" style={{ background: color }} />
      </span>
      <div className="relative h-5">
        <div className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-neutral-200 dark:bg-white/10" />
        <div className="absolute left-0 top-1/2 h-2 -translate-y-1/2 rounded-full" style={{ width: `${deel}%`, background: color }} />
        <span
          aria-hidden
          className={cn("pointer-events-none absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] bg-white shadow-md transition-transform duration-200", actief && "scale-125")}
          style={{ left: `calc(${deel}% + ${(0.5 - deel / 100) * 20}px)`, borderColor: color }}
        />
        <input
          type="range"
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={stand}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (value === undefined) setEigen(v);
            onValueChange?.(v);
          }}
          onPointerDown={() => setActief(true)}
          onPointerUp={() => setActief(false)}
          onFocus={() => setActief(true)}
          onBlur={() => setActief(false)}
          className="absolute inset-0 w-full cursor-pointer opacity-0"
          {...props}
        />
      </div>
      <div className="mt-2 flex justify-between text-xs text-neutral-400">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}
