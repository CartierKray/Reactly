"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Depth Card
 *
 * Een kaart met lagen die bij muisbeweging op verschillende diepte
 * verschuiven: achtergrond traag, voorgrond snel. Geeft een echt 3D-gevoel,
 * zonder WebGL. Stil bij "beweging verminderen".
 */

export interface DepthLayer {
  content: React.ReactNode;
  /** Hoe ver de laag meebeweegt (0 is stil, 1 is veel). */
  depth: number;
  className?: string;
}

export interface DepthCardProps extends React.HTMLAttributes<HTMLDivElement> {
  layers: DepthLayer[];
  /** Maximale verschuiving in px bij depth 1. */
  strength?: number;
}

export function DepthCard({ layers, strength = 28, className, ...props }: DepthCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const rust = React.useRef(false);
  React.useEffect(() => {
    rust.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  return (
    <div
      ref={ref}
      onPointerMove={(e) => {
        if (rust.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        setPos({ x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 });
      }}
      onPointerLeave={() => setPos({ x: 0, y: 0 })}
      className={cn("relative overflow-hidden rounded-3xl [perspective:1000px]", className)}
      {...props}
    >
      <div
        className="relative size-full transition-transform duration-300 ease-out [transform-style:preserve-3d]"
        style={{ transform: `rotateX(${-pos.y * 6}deg) rotateY(${pos.x * 6}deg)` }}
      >
        {layers.map((l, i) => (
          <div
            key={i}
            className={cn("absolute inset-0 transition-transform duration-300 ease-out", l.className)}
            style={{ transform: `translate3d(${-pos.x * strength * l.depth}px, ${-pos.y * strength * l.depth}px, ${l.depth * 40}px)` }}
          >
            {l.content}
          </div>
        ))}
      </div>
    </div>
  );
}
