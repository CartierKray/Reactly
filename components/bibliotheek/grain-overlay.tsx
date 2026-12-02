import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Grain Overlay
 *
 * Een laagje filmkorrel over een verloop of foto, voor die warme, analoge
 * look. Een piepklein SVG-ruisplaatje dat licht verspringt. Zet het in een
 * vak met position relative en overflow hidden. Puur CSS.
 */

export interface GrainOverlayProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sterkte van de korrel (0 tot 1). */
  opacity?: number;
  /** Laat de korrel licht verspringen. */
  animated?: boolean;
}

const RUIS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function GrainOverlay({ opacity = 0.22, animated = true, className, style, ...props }: GrainOverlayProps) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute -inset-1/2 z-10 mix-blend-overlay", animated && "motion-safe:animate-grain", className)}
      style={{ backgroundImage: RUIS, opacity, ...style }}
      {...props}
    />
  );
}
