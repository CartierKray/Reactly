"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Sparkles Text
 *
 * Tekst met kleine sterretjes die op willekeurige plekken opflonkeren,
 * draaien en weer verdwijnen. Twee kleuren, een instelbaar aantal en
 * stilstand bij "beweging verminderen".
 */

export interface SparklesTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  colors?: [string, string];
  /** Aantal sterretjes tegelijk. */
  count?: number;
}

type Ster = { id: number; x: number; y: number; kleur: string; grootte: number; vertraging: number; duur: number };

export function SparklesText({ colors = ["#a78bfa", "#f472b6"], count = 10, className, children, ...props }: SparklesTextProps) {
  const [sterren, setSterren] = React.useState<Ster[]>([]);
  const [eerste, tweede] = colors;

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const maak = (): Ster => ({
      id: id++,
      x: Math.random() * 100,
      y: Math.random() * 100,
      kleur: Math.random() > 0.5 ? tweede : eerste,
      grootte: 8 + Math.random() * 10,
      vertraging: Math.random() * 1.5,
      duur: 1.6 + Math.random() * 1.4,
    });
    setSterren(Array.from({ length: count }, maak));
    const t = window.setInterval(() => setSterren((s) => s.map((ster) => (Math.random() < 0.3 ? maak() : ster))), 1000);
    return () => window.clearInterval(t);
  }, [count, eerste, tweede]);

  return (
    <span className={cn("relative inline-block", className)} {...props}>
      {sterren.map((s) => (
        <svg
          key={s.id}
          aria-hidden
          viewBox="0 0 21 21"
          className="pointer-events-none absolute z-20 motion-safe:animate-sparkle"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.grootte, height: s.grootte, translate: "-50% -50%", color: s.kleur, animationDelay: `${s.vertraging}s`, animationDuration: `${s.duur}s` }}
        >
          <path d="M10.5 0C11.3 6.2 14.8 9.7 21 10.5 14.8 11.3 11.3 14.8 10.5 21 9.7 14.8 6.2 11.3 0 10.5 6.2 9.7 9.7 6.2 10.5 0Z" fill="currentColor" />
        </svg>
      ))}
      <span className="relative">{children}</span>
    </span>
  );
}
