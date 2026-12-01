"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Focus Cards
 *
 * Een raster van beeldkaarten: ga je met de muis op één kaart staan, dan
 * komt die naar voren en vervagen de andere. Voor portfolio's, cases en
 * blogoverzichten.
 */

export interface FocusCard {
  title: string;
  /** Afbeelding (url); zonder afbeelding een kleurverloop. */
  src?: string;
  /** CSS-verloop als er geen afbeelding is. */
  gradient?: string;
  meta?: string;
}

export interface FocusCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  cards: FocusCard[];
}

export function FocusCards({ cards, className, ...props }: FocusCardsProps) {
  const [actief, setActief] = React.useState<number | null>(null);
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)} onPointerLeave={() => setActief(null)} {...props}>
      {cards.map((c, i) => (
        <div
          key={`${c.title}-${i}`}
          onPointerEnter={() => setActief(i)}
          className={cn(
            "relative h-64 overflow-hidden rounded-3xl transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)]",
            actief !== null && actief !== i && "scale-[0.98] opacity-60 blur-[2px]",
            actief === i && "scale-[1.02]",
          )}
          style={c.src ? undefined : { background: c.gradient ?? "linear-gradient(135deg,#6366f1,#ec4899)" }}
        >
          {c.src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={c.src} alt="" className="absolute inset-0 size-full object-cover" />
          )}
          <div className={cn("absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 transition-opacity duration-500", actief === i ? "opacity-100" : "opacity-80")}>
            {c.meta && <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/70">{c.meta}</p>}
            <p className="mt-1 text-xl font-semibold tracking-tight text-white">{c.title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
