import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Radar
 *
 * Een radarscherm met ringen, een draaiende scanbaan en stipjes die precies
 * oplichten op het moment dat de baan ze raakt. Mooi voor "we scannen je
 * site" of "kansen gevonden". Puur CSS, ook als servercomponent.
 */

export interface RadarProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Doorsnede in px. */
  size?: number;
  /** Seconden per rondje. */
  duration?: number;
  color?: string;
  /** Stipjes: hoek in graden (0 is boven, met de klok mee) en afstand van 0 tot 1. */
  blips?: { angle: number; distance: number }[];
}

const STANDAARD = [
  { angle: 38, distance: 0.62 },
  { angle: 112, distance: 0.38 },
  { angle: 205, distance: 0.74 },
  { angle: 290, distance: 0.5 },
  { angle: 330, distance: 0.82 },
];

export function Radar({ size = 280, duration = 4, color = "#10b981", blips = STANDAARD, className, style, ...props }: RadarProps) {
  return (
    <div role="img" aria-label="Radar die scant" className={cn("relative overflow-hidden rounded-full", className)} style={{ width: size, height: size, ...style }} {...props}>
      <div className="absolute inset-0 rounded-full border" style={{ borderColor: `${color}55`, background: `radial-gradient(circle, ${color}1a, transparent 70%)` }} />
      {[0.25, 0.5, 0.75].map((f) => (
        <div key={f} className="absolute rounded-full border" style={{ inset: `${(1 - f) * 50}%`, borderColor: `${color}30` }} />
      ))}
      <div className="absolute inset-x-0 top-1/2 h-px" style={{ background: `${color}30` }} />
      <div className="absolute inset-y-0 left-1/2 w-px" style={{ background: `${color}30` }} />
      <div
        aria-hidden
        className="absolute inset-0 rounded-full motion-safe:animate-spin"
        style={{ animationDuration: `${duration}s`, animationTimingFunction: "linear", background: `conic-gradient(from 0deg, transparent 0deg, transparent 290deg, ${color}55 350deg, ${color} 360deg)` }}
      />
      {blips.map((b, i) => {
        const a = (b.angle * Math.PI) / 180;
        return (
          <span
            key={i}
            aria-hidden
            className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 motion-safe:animate-radar-blip"
            style={{
              left: `${50 + Math.sin(a) * b.distance * 50}%`,
              top: `${50 - Math.cos(a) * b.distance * 50}%`,
              background: color,
              boxShadow: `0 0 12px 3px ${color}`,
              animationDuration: `${duration}s`,
              animationDelay: `${(b.angle / 360) * duration}s`,
            }}
          />
        );
      })}
      <span className="absolute left-1/2 top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ background: color }} />
    </div>
  );
}
