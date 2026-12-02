"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Image Trail
 *
 * Beweeg je muis door het vlak en er verschijnt een spoor van beelden die
 * opploppen, licht gedraaid, en weer wegzakken. Werkt met afbeeldingen
 * (url) of met je eigen elementen; je eigen inhoud blijft erboven.
 */

export interface ImageTrailProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Wat er achter je cursor verschijnt: afbeeldingen (url) of eigen elementen. */
  items: React.ReactNode[];
  /** Afstand in px tussen twee beelden. */
  threshold?: number;
  /** Levensduur van één beeld in ms. */
  life?: number;
}

type Spoor = { id: number; x: number; y: number; i: number; draai: number };

export function ImageTrail({ items, threshold = 70, life = 1000, className, children, ...props }: ImageTrailProps) {
  const [sporen, setSporen] = React.useState<Spoor[]>([]);
  const laatste = React.useRef<{ x: number; y: number } | null>(null);
  const teller = React.useRef(0);
  const rust = React.useRef(false);

  React.useEffect(() => {
    rust.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const beweeg = (e: React.PointerEvent<HTMLDivElement>) => {
    if (rust.current || !items.length) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const l = laatste.current;
    if (l && Math.hypot(x - l.x, y - l.y) < threshold) return;
    laatste.current = { x, y };
    const id = teller.current++;
    setSporen((s) => [...s.slice(-14), { id, x, y, i: id % items.length, draai: (Math.random() - 0.5) * 16 }]);
    window.setTimeout(() => setSporen((s) => s.filter((p) => p.id !== id)), life);
  };

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      onPointerMove={beweeg}
      onPointerLeave={() => {
        laatste.current = null;
      }}
      {...props}
    >
      {sporen.map((p) => {
        const item = items[p.i];
        return (
          <div
            key={p.id}
            aria-hidden
            className="pointer-events-none absolute z-0 h-36 w-28 overflow-hidden rounded-xl shadow-2xl motion-safe:animate-image-trail"
            style={{ left: p.x, top: p.y, ["--draai" as string]: `${p.draai}deg`, animationDuration: `${life}ms` }}
          >
            {typeof item === "string" ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={item} alt="" className="size-full object-cover" />
            ) : (
              item
            )}
          </div>
        );
      })}
      <div className="relative z-10 size-full">{children}</div>
    </div>
  );
}
