"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Scroll Velocity Text
 *
 * Twee rijen tekst die rustig voorbij schuiven en versnellen naarmate je
 * harder scrolt, en dan weer uitlopen. Geeft je pagina energie. Stil bij
 * "beweging verminderen".
 */

export interface ScrollVelocityTextProps extends React.HTMLAttributes<HTMLDivElement> {
  text: string;
  /** Basissnelheid in px per seconde. */
  baseVelocity?: number;
}

function Rij({ text, snelheid, richting }: { text: string; snelheid: React.MutableRefObject<number>; richting: 1 | -1 }) {
  const ref = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0;
    let vorige = performance.now();
    let frame = 0;
    const loop = (nu: number) => {
      const dt = Math.min(0.05, (nu - vorige) / 1000);
      vorige = nu;
      const breedte = el.scrollWidth / 2;
      x -= richting * snelheid.current * dt;
      if (x <= -breedte) x += breedte;
      if (x > 0) x -= breedte;
      el.style.transform = `translateX(${x}px)`;
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [richting, snelheid]);
  const stuk = Array.from({ length: 6 }, (_, i) => (
    <span key={i} className="pr-[0.5em]">
      {text} <span className="opacity-40">✦</span>
    </span>
  ));
  return (
    <div className="overflow-hidden">
      <div ref={ref} className="flex w-max whitespace-nowrap will-change-transform">
        {stuk}
        <span aria-hidden className="flex">
          {stuk}
        </span>
      </div>
    </div>
  );
}

export function ScrollVelocityText({ text, baseVelocity = 60, className, ...props }: ScrollVelocityTextProps) {
  const snelheid = React.useRef(baseVelocity);

  React.useEffect(() => {
    let laatste = 0;
    let doel = baseVelocity;
    let frame = 0;
    const opScroll = (e: Event) => {
      const bron = e.target === document ? document.scrollingElement : (e.target as HTMLElement);
      const y = bron?.scrollTop ?? 0;
      doel = baseVelocity + Math.min(900, Math.abs(y - laatste) * 22);
      laatste = y;
    };
    const uitloop = () => {
      snelheid.current += (doel - snelheid.current) * 0.08;
      doel += (baseVelocity - doel) * 0.06;
      frame = requestAnimationFrame(uitloop);
    };
    frame = requestAnimationFrame(uitloop);
    document.addEventListener("scroll", opScroll, { capture: true, passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", opScroll, { capture: true });
    };
  }, [baseVelocity]);

  return (
    <div aria-label={text} className={cn("space-y-2 text-5xl font-bold uppercase tracking-tight md:text-7xl", className)} {...props}>
      <div aria-hidden>
        <Rij text={text} snelheid={snelheid} richting={1} />
      </div>
      <div aria-hidden className="text-transparent [-webkit-text-stroke:1.5px_currentColor]">
        <Rij text={text} snelheid={snelheid} richting={-1} />
      </div>
    </div>
  );
}
