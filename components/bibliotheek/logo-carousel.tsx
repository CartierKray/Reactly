"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Logo Carousel
 *
 * Een rij vaste plekken waarin logo's om de beurt wisselen: het oude logo
 * zakt vervagend weg, het nieuwe komt van onderen op, plek voor plek iets
 * later. Rustiger dan een lopende band en past in elke breedte.
 */

export interface LogoCarouselProps extends React.HTMLAttributes<HTMLDivElement> {
  logos: React.ReactNode[];
  /** Aantal plekken naast elkaar. */
  columns?: number;
  /** Tijd per wissel in ms. */
  interval?: number;
}

const mod = (a: number, n: number) => ((a % n) + n) % n;

export function LogoCarousel({ logos, columns = 3, interval = 2800, className, style, ...props }: LogoCarouselProps) {
  const [stap, setStap] = React.useState(0);

  React.useEffect(() => {
    if (logos.length <= columns || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setStap((s) => s + 1), interval);
    return () => window.clearInterval(t);
  }, [interval, logos.length, columns]);

  return (
    <div className={cn("grid gap-4", className)} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`, ...style }} {...props}>
      {Array.from({ length: columns }, (_, j) => {
        const huidig = mod(stap * columns + j, logos.length);
        const vorig = mod((stap - 1) * columns + j, logos.length);
        return (
          <div key={j} className="relative grid h-16 place-items-center overflow-hidden">
            {stap > 0 && (
              <div key={`uit-${stap}`} aria-hidden className="absolute inset-0 grid place-items-center motion-safe:animate-logo-out" style={{ animationDelay: `${j * 140}ms` }}>
                {logos[vorig]}
              </div>
            )}
            <div key={`in-${stap}`} className={cn("grid place-items-center", stap > 0 && "motion-safe:animate-logo-in")} style={{ animationDelay: `${j * 140}ms` }}>
              {logos[huidig]}
            </div>
          </div>
        );
      })}
    </div>
  );
}
