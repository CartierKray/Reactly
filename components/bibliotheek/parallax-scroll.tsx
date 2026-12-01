"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Parallax Scroll
 *
 * Een raster in drie kolommen die tijdens het scrollen elk op een eigen
 * tempo bewegen: de middelste tegen de andere in. Voor portfolio's en
 * moodboards. Werkt in de pagina en in een eigen scrollvak.
 */

export interface ParallaxScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  /** De tegels (afbeeldingen, kaarten, wat je wilt). */
  items: React.ReactNode[];
  /** Hoeveel px de kolommen maximaal verschuiven. */
  strength?: number;
}

export function ParallaxScroll({ items, strength = 140, className, ...props }: ParallaxScrollProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [deel, setDeel] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const meet = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      setDeel(Math.min(1, Math.max(-1, (window.innerHeight / 2 - (r.top + r.height / 2)) / (window.innerHeight / 2 + r.height / 2))));
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(meet);
    };
    meet();
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", plan);
    };
  }, []);

  const kolommen: React.ReactNode[][] = [[], [], []];
  items.forEach((it, i) => kolommen[i % 3].push(it));
  const verschuiving = [deel * strength, -deel * strength, deel * strength * 0.6];

  return (
    <div ref={ref} className={cn("grid grid-cols-3 items-start gap-4", className)} {...props}>
      {kolommen.map((kol, k) => (
        <div key={k} className="grid gap-4 will-change-transform" style={{ transform: `translateY(${verschuiving[k]}px)` }}>
          {kol.map((it, i) => (
            <div key={i}>{it}</div>
          ))}
        </div>
      ))}
    </div>
  );
}
