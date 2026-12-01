import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Retro Grid
 *
 * Een raster dat in perspectief eindeloos naar je toe rolt, met een
 * gloeiende horizon: synthwave in een paar regels CSS. Zet je content er
 * gewoon in; het raster ligt eronder.
 */

export interface RetroGridProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kanteling van de vloer in graden. */
  angle?: number;
  /** Grootte van een rastervak in px. */
  cellSize?: number;
  /** Kleur van de horizon (elke CSS-kleur). */
  glow?: string;
  /** Seconden per vak; lager is sneller. */
  speed?: number;
}

export function RetroGrid({ angle = 72, cellSize = 56, glow = "#ec4899", speed = 1.4, className, children, ...props }: RetroGridProps) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[62%] [perspective:340px]">
        <div
          className="absolute inset-x-[-60%] top-0 h-[260%] origin-top motion-safe:animate-retro-grid [--retro-line:rgb(0_0_0/0.22)] dark:[--retro-line:rgb(255_255_255/0.2)]"
          style={{
            transform: `rotateX(${angle}deg)`,
            backgroundImage: "linear-gradient(to right, var(--retro-line) 1px, transparent 1px), linear-gradient(to bottom, var(--retro-line) 1px, transparent 1px)",
            backgroundSize: `${cellSize}px ${cellSize}px`,
            animationDuration: `${speed}s`,
            ["--retro-cell" as string]: `${cellSize}px`,
            maskImage: "linear-gradient(to bottom, transparent, #000 30%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 30%)",
          }}
        />
        {/* De horizon */}
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${glow}, transparent)` }} />
        <div className="absolute inset-x-[10%] -top-10 h-20 blur-2xl" style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${glow} 55%, transparent), transparent)` }} />
      </div>
      {children}
    </div>
  );
}
