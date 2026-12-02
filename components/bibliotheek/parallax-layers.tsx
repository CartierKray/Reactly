"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Parallax Layers
 *
 * Een scène van lagen die met je muis meebewegen, elk op een eigen diepte:
 * dichtbij beweegt veel, ver weg weinig. Geeft een plat ontwerp ineens
 * diepte. Twee CSS-variabelen, geen rerenders; op touch blijft het stil.
 */

export interface ParallaxLayer {
  content: React.ReactNode;
  /** Diepte: 0 is stil, 1 beweegt het meest; negatief beweegt andersom. */
  depth: number;
  className?: string;
}

export interface ParallaxLayersProps extends React.HTMLAttributes<HTMLDivElement> {
  layers: ParallaxLayer[];
  /** Maximale verschuiving in px. */
  strength?: number;
}

export function ParallaxLayers({ layers, strength = 36, className, children, ...props }: ParallaxLayersProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={cn("relative isolate overflow-hidden", className)}
      style={{ ["--px" as string]: 0, ["--py" as string]: 0 }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--px", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        e.currentTarget.style.setProperty("--py", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      }}
      onPointerLeave={(e) => {
        e.currentTarget.style.setProperty("--px", "0");
        e.currentTarget.style.setProperty("--py", "0");
      }}
      {...props}
    >
      {layers.map((l, i) => (
        <div
          key={i}
          aria-hidden
          className={cn("pointer-events-none absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:[transform:none]", l.className)}
          style={{ transform: `translate3d(calc(var(--px) * ${l.depth * strength}px), calc(var(--py) * ${l.depth * strength}px), 0)` }}
        >
          {l.content}
        </div>
      ))}
      {children && <div className="relative">{children}</div>}
    </div>
  );
}
