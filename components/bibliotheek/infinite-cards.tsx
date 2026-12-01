import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Infinite Cards
 *
 * Een band met kaarten (reviews, citaten, cases) die eindeloos voorbij
 * glijdt, met zachte vervaging aan de randen. Pauzeert bij hover. Puur CSS.
 */

export interface InfiniteCardItem {
  quote: string;
  name: string;
  title?: string;
}

export interface InfiniteCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: InfiniteCardItem[];
  direction?: "left" | "right";
  /** Seconden per volledige ronde. */
  duration?: number;
  pauseOnHover?: boolean;
}

export function InfiniteCards({ items, direction = "left", duration = 40, pauseOnHover = true, className, ...props }: InfiniteCardsProps) {
  const kaart = (it: InfiniteCardItem, i: number, kopie: boolean) => (
    <li
      key={`${kopie ? "b" : "a"}-${i}`}
      aria-hidden={kopie || undefined}
      className="w-[340px] shrink-0 rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-900"
    >
      <p className="text-[15px] leading-relaxed text-neutral-800 dark:text-white/85">&ldquo;{it.quote}&rdquo;</p>
      <p className="mt-5 text-sm font-semibold text-neutral-950 dark:text-white">{it.name}</p>
      {it.title && <p className="text-xs text-neutral-500 dark:text-white/50">{it.title}</p>}
    </li>
  );
  return (
    <div className={cn("group/inf relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]", className)} {...props}>
      <ul
        className={cn("flex w-max gap-4 py-2 motion-safe:animate-infinite-cards", pauseOnHover && "group-hover/inf:[animation-play-state:paused]")}
        style={{ animationDuration: `${duration}s`, animationDirection: direction === "right" ? "reverse" : "normal" }}
      >
        {items.map((it, i) => kaart(it, i, false))}
        {items.map((it, i) => kaart(it, i, true))}
      </ul>
    </div>
  );
}
