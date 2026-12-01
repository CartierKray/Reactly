import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Meteors
 *
 * Vallende sterren die schuin door een vlak schieten. Zet de component in een
 * element met `relative` en `overflow-hidden`. De posities liggen vast in
 * plaats van willekeurig, dus server en browser renderen precies hetzelfde.
 */

export interface MeteorsProps {
  /** Aantal meteoren. */
  count?: number;
  /** Richting van de val in graden: 0 is naar rechts, 90 recht naar beneden. */
  angle?: number;
  /** Lengte van de staart in px. */
  tail?: number;
  /** Kleur van de meteoren (elke CSS-kleur). */
  color?: string;
  className?: string;
}

/** Vast "willekeurig" getal tussen 0 en 1, per meteoor en eigenschap. */
function ruis(i: number, n: number) {
  const x = Math.sin((i + 1) * 12.9898 + n * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function Meteors({ count = 18, angle = 145, tail = 120, color = "#ffffff", className }: MeteorsProps) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden", className)}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute size-[3px] rounded-full motion-safe:animate-meteor"
          style={{
            top: `${(-10 + ruis(i, 1) * 45).toFixed(2)}%`,
            left: `${(5 + ruis(i, 2) * 110).toFixed(2)}%`,
            background: color,
            boxShadow: `0 0 10px 2px color-mix(in srgb, ${color} 45%, transparent)`,
            animationDelay: `${(ruis(i, 3) * 9).toFixed(2)}s`,
            animationDuration: `${(3.2 + ruis(i, 4) * 4.5).toFixed(2)}s`,
            ["--meteor-angle" as string]: `${angle}deg`,
          }}
        >
          {/* De staart ligt achter de kop, tegen de vliegrichting in. */}
          <span
            className="absolute right-full top-1/2 h-px -translate-y-1/2"
            style={{ width: tail, background: `linear-gradient(to right, transparent, ${color})` }}
          />
        </span>
      ))}
    </div>
  );
}
