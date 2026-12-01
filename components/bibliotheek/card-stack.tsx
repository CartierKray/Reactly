"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Card Stack
 *
 * Een stapel kaarten waarvan steeds de voorste achteraan schuift, zodat de
 * volgende in beeld komt. Voor updates, reviews of kenmerken. Stopt zolang
 * de muis erop staat; met "beweging verminderen" staat de stapel stil.
 */

export interface CardStackProps extends React.HTMLAttributes<HTMLDivElement> {
  /** De kaarten, van voor naar achter. */
  items: React.ReactNode[];
  /** Tijd per kaart in ms. */
  interval?: number;
  /** Afstand tussen de kaarten in px. */
  offset?: number;
  /** Hoeveel kleiner elke kaart erachter is. */
  scaleStep?: number;
  /** Klassen voor elke kaart. */
  cardClassName?: string;
}

export function CardStack({ items, interval = 3200, offset = 14, scaleStep = 0.06, className, cardClassName, ...props }: CardStackProps) {
  const [volgorde, setVolgorde] = React.useState(() => items.map((_, i) => i));
  const pauze = React.useRef(false);

  React.useEffect(() => {
    setVolgorde(items.map((_, i) => i));
  }, [items.length]); // eslint-disable-line react-hooks/exhaustive-deps

  React.useEffect(() => {
    if (items.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!pauze.current) setVolgorde((v) => [...v.slice(1), v[0]]);
    }, interval);
    return () => window.clearInterval(id);
  }, [items.length, interval]);

  return (
    <div
      className={cn("relative", className)}
      onPointerEnter={() => (pauze.current = true)}
      onPointerLeave={() => (pauze.current = false)}
      {...props}
    >
      {items.map((item, i) => {
        const plek = volgorde.indexOf(i);
        const zichtbaar = plek < 3;
        return (
          <div
            key={i}
            aria-hidden={plek !== 0}
            className={cn(
              "absolute inset-x-0 top-0 rounded-3xl border border-neutral-200 bg-white p-6 shadow-[0_20px_50px_-24px_rgb(0_0_0/0.35)] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] dark:border-white/10 dark:bg-neutral-900",
              cardClassName,
            )}
            style={{
              zIndex: items.length - plek,
              opacity: zichtbaar ? 1 - plek * 0.15 : 0,
              transform: `translateY(${-plek * offset}px) scale(${1 - plek * scaleStep})`,
              transformOrigin: "top center",
            }}
          >
            {item}
          </div>
        );
      })}
    </div>
  );
}
