import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Moving Stripes
 *
 * Schuine strepen die rustig voorbij schuiven, vervaagd naar de randen.
 * Een herhalend verloop, dus scherp op elk scherm en zonder afbeelding.
 * Mooi achter een actie, een waarschuwing of een "in aanbouw"-blok.
 */

export interface MovingStripesProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
  /** Afstand tussen strepen in px. */
  gap?: number;
  /** Seconden per verschuiving. */
  duration?: number;
}

export function MovingStripes({ color = "rgba(99,102,241,0.18)", gap = 14, duration = 1.2, className, children, style, ...props }: MovingStripesProps) {
  const vervaag = "radial-gradient(ellipse at center, black 30%, transparent 75%)";
  return (
    <div className={cn("relative isolate overflow-hidden", className)} style={style} {...props}>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 motion-safe:animate-stripes-move"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, ${color} 0 2px, transparent 2px ${gap}px)`,
          backgroundSize: `${gap * Math.SQRT2}px ${gap * Math.SQRT2}px`,
          ["--stripe-tegel" as string]: `${gap * Math.SQRT2}px`,
          animationDuration: `${duration}s`,
          maskImage: vervaag,
          WebkitMaskImage: vervaag,
        }}
      />
      {children}
    </div>
  );
}
