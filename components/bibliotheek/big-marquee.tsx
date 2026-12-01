import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Big Marquee
 *
 * Reuzentekst die in twee rijen tegen elkaar in voorbij schuift, de ene
 * gevuld en de andere als contour. Voor een statement tussen twee secties.
 * Puur CSS, pauzeert bij hover.
 */

export interface BigMarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  items: string[];
  /** Seconden per volledige ronde. */
  duration?: number;
  /** Teken tussen de woorden. */
  separator?: React.ReactNode;
}

function Rij({ items, separator, omgekeerd, contour, duration }: { items: string[]; separator: React.ReactNode; omgekeerd?: boolean; contour?: boolean; duration: number }) {
  const reeks = (sleutel: string) =>
    items.map((t, i) => (
      <span key={`${sleutel}-${i}`} className="flex shrink-0 items-center gap-[0.35em] pr-[0.35em]">
        <span className={cn(contour && "text-transparent [-webkit-text-stroke:1.5px_currentColor]")}>{t}</span>
        <span aria-hidden className="text-[0.45em] opacity-60">
          {separator}
        </span>
      </span>
    ));
  return (
    <div className="flex w-max motion-safe:animate-big-marquee group-hover/bm:[animation-play-state:paused]" style={{ animationDuration: `${duration}s`, animationDirection: omgekeerd ? "reverse" : "normal" }}>
      {reeks("a")}
      <span aria-hidden className="flex">
        {reeks("b")}
      </span>
    </div>
  );
}

export function BigMarquee({ items, duration = 30, separator = "✦", className, ...props }: BigMarqueeProps) {
  return (
    <div className={cn("group/bm overflow-hidden whitespace-nowrap text-6xl font-bold uppercase leading-[1.05] tracking-tight md:text-8xl", className)} {...props}>
      <Rij items={items} separator={separator} duration={duration} />
      <Rij items={items} separator={separator} duration={duration * 1.15} omgekeerd contour />
    </div>
  );
}
