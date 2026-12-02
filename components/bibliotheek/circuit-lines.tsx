import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Circuit Lines
 *
 * Een printplaat als achtergrond: banen met rechte hoeken, knooppunten aan de
 * uiteinden en lichtpulsen die over de banen reizen. Vaste vorm per zaad,
 * op de server berekend; puur SVG en CSS.
 */

export interface CircuitLinesProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
  /** Aantal banen. */
  traces?: number;
  seed?: number;
}

function willekeurig(zaad: number) {
  let s = zaad % 2147483647 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function CircuitLines({ color = "#22d3ee", traces = 18, seed = 3, className, children, ...props }: CircuitLinesProps) {
  const kans = willekeurig(seed * 7919 + traces);
  const raster = 40;
  const banen = Array.from({ length: traces }, () => {
    let x = Math.round((kans() * 1000) / raster) * raster;
    let y = Math.round((kans() * 500) / raster) * raster;
    const punten: [number, number][] = [[x, y]];
    let horizontaal = kans() > 0.5;
    const stappen = 2 + Math.floor(kans() * 3);
    for (let i = 0; i < stappen; i++) {
      const lengte = (1 + Math.floor(kans() * 4)) * raster * (kans() > 0.5 ? 1 : -1);
      if (horizontaal) x = Math.min(1000, Math.max(0, x + lengte));
      else y = Math.min(500, Math.max(0, y + lengte));
      punten.push([x, y]);
      horizontaal = !horizontaal;
    }
    return { d: "M" + punten.map((p) => p.join(",")).join(" L"), begin: punten[0], eind: punten[punten.length - 1], duur: 3 + kans() * 4, vertraging: -kans() * 6 };
  });

  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <svg aria-hidden viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full">
        {banen.map((b, i) => (
          <g key={i}>
            <path d={b.d} fill="none" strokeWidth="1" className="stroke-neutral-300 dark:stroke-white/10" />
            <path
              d={b.d}
              fill="none"
              stroke={color}
              strokeWidth="1.6"
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="0.12 1"
              className="opacity-0 motion-safe:animate-circuit-pulse motion-safe:opacity-100"
              style={{ animationDuration: `${b.duur}s`, animationDelay: `${b.vertraging}s` }}
            />
            <circle cx={b.begin[0]} cy={b.begin[1]} r="3" className="fill-neutral-300 dark:fill-white/20" />
            <circle cx={b.eind[0]} cy={b.eind[1]} r="3.5" fill="none" stroke={color} strokeWidth="1.5" />
          </g>
        ))}
      </svg>
      {children}
    </div>
  );
}
