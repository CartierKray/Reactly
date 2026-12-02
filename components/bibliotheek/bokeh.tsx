import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Bokeh
 *
 * Zachte, onscherpe lichtvlekken in een paar kleuren die traag rondzweven,
 * zoals de achtergrond van een foto met open diafragma. Radiale verlopen in
 * plaats van blur-filters, dus licht voor elk toestel. Puur CSS.
 */

export interface BokehProps extends React.HTMLAttributes<HTMLDivElement> {
  colors?: string[];
  count?: number;
}

function willekeurig(zaad: number) {
  let s = zaad;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

export function Bokeh({ colors = ["#f472b6", "#818cf8", "#22d3ee", "#fbbf24"], count = 16, className, children, ...props }: BokehProps) {
  const kans = willekeurig(count * 131 + colors.length);
  const vlekken = Array.from({ length: count }, (_, i) => ({
    x: Math.round(kans() * 100),
    y: Math.round(kans() * 100),
    maat: Math.round(60 + kans() * 160),
    kleur: colors[i % colors.length],
    sterkte: 0.25 + kans() * 0.45,
    duur: Math.round(12 + kans() * 14),
    vertraging: -Math.round(kans() * 20),
  }));
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden className="absolute inset-0 -z-10">
        {vlekken.map((v, i) => (
          <span
            key={i}
            className="absolute rounded-full motion-safe:animate-bokeh-drift"
            style={{
              left: `${v.x}%`,
              top: `${v.y}%`,
              width: v.maat,
              height: v.maat,
              opacity: v.sterkte,
              background: `radial-gradient(circle, ${v.kleur} 0%, ${v.kleur}66 35%, transparent 70%)`,
              animationDuration: `${v.duur}s`,
              animationDelay: `${v.vertraging}s`,
              translate: "-50% -50%",
            }}
          />
        ))}
      </div>
      {children}
    </div>
  );
}
