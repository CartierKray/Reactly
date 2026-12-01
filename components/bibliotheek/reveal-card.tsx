"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Reveal Card
 *
 * Een kaart met een tweede laag die als een cirkel openvouwt vanaf de plek
 * waar je muis binnenkomt. Ideaal voor een "voor en na", een prijs achter een
 * teaser of extra uitleg. Werkt ook met het toetsenbord (focus).
 */

export interface RevealCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** De laag die je eerst ziet. */
  base: React.ReactNode;
  /** De laag die openvouwt. */
  reveal: React.ReactNode;
  /** Duur van het openvouwen in ms. */
  duration?: number;
}

export function RevealCard({ base, reveal, duration = 700, className, style, ...props }: RevealCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const zet = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rx", `${e.clientX - r.left}px`);
    el.style.setProperty("--ry", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      tabIndex={0}
      onPointerEnter={zet}
      onPointerLeave={zet}
      className={cn("group/reveal relative isolate overflow-hidden rounded-3xl outline-none [--rx:50%] [--ry:50%] focus-visible:ring-2 focus-visible:ring-rose-500/60", className)}
      style={{ ...style, ["--reveal-duur" as string]: `${duration}ms` }}
      {...props}
    >
      <div className="relative h-full">{base}</div>
      <div className="absolute inset-0 transition-[clip-path] duration-[var(--reveal-duur)] ease-[cubic-bezier(.2,.75,.2,1)] [clip-path:circle(0%_at_var(--rx)_var(--ry))] group-hover/reveal:[clip-path:circle(150%_at_var(--rx)_var(--ry))] group-focus-visible/reveal:[clip-path:circle(150%_at_var(--rx)_var(--ry))] motion-reduce:transition-none">
        {reveal}
      </div>
    </div>
  );
}
