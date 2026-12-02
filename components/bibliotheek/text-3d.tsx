"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Text 3D
 *
 * Een woord met echte diepte: tientallen lagen achter elkaar vormen een
 * blok dat naar je cursor kantelt. Kies de kleur van de voorkant (via je
 * tekstkleur) en van de zijkant; de diepte schaduwt vanzelf af.
 */

export interface Text3DProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  /** Aantal lagen. */
  layers?: number;
  /** Afstand tussen twee lagen in px. */
  depth?: number;
  /** Kleur van de zijkanten. */
  sideColor?: string;
}

const RUST = { x: -12, y: 18 };

export function Text3D({ text, layers = 14, depth = 1.6, sideColor = "#4f46e5", className, ...props }: Text3DProps) {
  const [kanteling, setKanteling] = React.useState(RUST);
  return (
    <div
      className={cn("grid select-none place-items-center [perspective:900px]", className)}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        setKanteling({ x: py * -30, y: px * 40 });
      }}
      onPointerLeave={() => setKanteling(RUST)}
      {...props}
    >
      <div
        role="img"
        aria-label={text}
        className="relative grid transition-transform duration-300 ease-out [transform-style:preserve-3d] motion-reduce:transition-none"
        style={{ transform: `rotateX(${kanteling.x}deg) rotateY(${kanteling.y}deg)` }}
      >
        {Array.from({ length: layers }, (_, i) => (
          <span
            key={i}
            aria-hidden
            className="col-start-1 row-start-1 font-black leading-none tracking-tight"
            style={{
              transform: `translateZ(${-i * depth}px)`,
              color: i === 0 ? undefined : sideColor,
              filter: i === 0 ? undefined : `brightness(${1 - (i / layers) * 0.55})`,
            }}
          >
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
