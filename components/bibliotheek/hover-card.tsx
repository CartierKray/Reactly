"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Hover Card
 *
 * Een kaartje dat na een korte pauze opent als je over een naam of link
 * gaat, met een voorproefje: profiel, product of artikel. Blijft open als je
 * er met je muis naartoe beweegt en opent ook bij focus met het toetsenbord.
 */

export interface HoverCardProps {
  children: React.ReactNode;
  /** De inhoud van het kaartje (gebruik spans, het staat in lopende tekst). */
  content: React.ReactNode;
  side?: "top" | "bottom";
  /** Wachttijd voor openen, in ms. */
  delay?: number;
  className?: string;
}

export function HoverCard({ children, content, side = "bottom", delay = 280, className }: HoverCardProps) {
  const [open, setOpen] = React.useState(false);
  const timer = React.useRef<number>();
  const plan = (waarde: boolean, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(waarde), ms);
  };

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <span
      className={cn("relative inline-block", className)}
      onPointerEnter={() => plan(true, delay)}
      onPointerLeave={() => plan(false, 160)}
      onFocus={() => plan(true, 0)}
      onBlur={() => plan(false, 0)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      {children}
      <span
        role="tooltip"
        className={cn(
          "absolute left-1/2 z-40 block w-72 -translate-x-1/2 rounded-2xl border border-neutral-200 bg-white p-4 text-left text-sm font-normal not-italic text-neutral-600 shadow-2xl shadow-neutral-900/10 transition duration-200 dark:border-white/10 dark:bg-neutral-900 dark:text-white/65 dark:shadow-black/40",
          side === "bottom" ? "top-full mt-2.5 origin-top" : "bottom-full mb-2.5 origin-bottom",
          open ? "visible scale-100 opacity-100" : "invisible scale-95 opacity-0",
        )}
      >
        {content}
      </span>
    </span>
  );
}
