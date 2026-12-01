import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Ripple Background
 *
 * Ringen die vanuit het midden rustig uitdijen, als een sonar achter je
 * content: perfect achter een logo, een app-icoon of een "nu live"-melding.
 * Puur CSS.
 */

export interface RippleBackgroundProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Aantal ringen. */
  rings?: number;
  /** Kleur van de ringen. */
  color?: string;
  /** Doorsnede van de grootste ring in px. */
  maxSize?: number;
}

export function RippleBackground({ rings = 6, color = "#6366f1", maxSize = 720, className, children, ...props }: RippleBackgroundProps) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden className="absolute inset-0 -z-10">
        {Array.from({ length: rings }, (_, i) => (
          <span
            key={i}
            className="absolute left-1/2 top-1/2 rounded-full border opacity-0 motion-safe:animate-ripple-wave motion-reduce:opacity-30"
            style={{
              width: maxSize,
              height: maxSize,
              borderColor: color,
              background: `radial-gradient(closest-side, transparent 70%, ${color}14)`,
              animationDelay: `${(i * 6) / rings}s`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
        <span className="absolute left-1/2 top-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" style={{ background: `${color}40` }} />
      </div>
      {children}
    </div>
  );
}
