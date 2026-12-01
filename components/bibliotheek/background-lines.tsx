import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Background Lines
 *
 * Gebogen lijnen over de hele achtergrond, met lichtpulsen die er rustig
 * langs reizen. Eén SVG, puur CSS, scherp op elk scherm en stil bij
 * "beweging verminderen".
 */

export interface BackgroundLinesProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleur van de lichtpulsen. */
  color?: string;
  /** Aantal lijnen. */
  lines?: number;
  /** Seconden per puls (de langzaamste lijn). */
  duration?: number;
}

/** Een golvende lijn van links naar rechts op hoogte y. */
const pad = (i: number, n: number) => {
  const y = 120 + (i * 660) / Math.max(1, n - 1);
  const golf = 90 + (i % 3) * 40;
  return `M-120 ${y} C 240 ${y - golf}, 480 ${y + golf}, 720 ${y} S 1200 ${y - golf}, 1560 ${y + golf * 0.4}`;
};

export function BackgroundLines({ color = "#818cf8", lines = 9, duration = 9, className, children, ...props }: BackgroundLinesProps) {
  const id = `lijnen-${React.useId().replace(/:/g, "")}`;
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <svg aria-hidden className="absolute inset-0 -z-10 size-full text-neutral-900 dark:text-white" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
        <defs>
          <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor={color} stopOpacity="0" />
            <stop offset="60%" stopColor={color} />
            <stop offset="100%" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        {Array.from({ length: lines }, (_, i) => {
          const d = pad(i, lines);
          return (
            <g key={i}>
              <path d={d} stroke="currentColor" strokeOpacity="0.07" strokeWidth="1.2" />
              <path
                d={d}
                stroke={`url(#${id})`}
                strokeWidth="1.8"
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray="0.14 1"
                strokeDashoffset={1}
                className="motion-safe:animate-lines-flow"
                style={{ animationDuration: `${duration + (i % 4) * 1.6}s`, animationDelay: `${-i * 1.3}s` }}
              />
            </g>
          );
        })}
      </svg>
      {children}
    </div>
  );
}
