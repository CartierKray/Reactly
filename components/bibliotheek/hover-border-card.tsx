"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Hover Border Card
 *
 * Een kaart waarvan de rand oplicht precies waar je muis is: een zachte
 * gloed die langs de rand meeglijdt, met een vleugje licht in de kaart zelf.
 * Werkt met elke inhoud.
 */

export interface HoverBorderCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleur van de gloed. */
  color?: string;
  /** Straal van de gloed in px. */
  radius?: number;
  /** Klassen voor het binnenvlak. */
  contentClassName?: string;
}

export function HoverBorderCard({ color = "#8b5cf6", radius = 220, className, contentClassName, children, style, ...props }: HoverBorderCardProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const volg = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--hx", `${e.clientX - r.left}px`);
    el.style.setProperty("--hy", `${e.clientY - r.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={volg}
      className={cn("group/hb relative rounded-3xl bg-neutral-200 p-px dark:bg-white/10", className)}
      style={{ ...style, ["--hb" as string]: color, ["--hr" as string]: `${radius}px` }}
      {...props}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/hb:opacity-100"
        style={{ background: "radial-gradient(var(--hr) circle at var(--hx, 50%) var(--hy, 50%), var(--hb), transparent 70%)" }}
      />
      <div className={cn("relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-white p-6 dark:bg-neutral-950", contentClassName)}>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/hb:opacity-100"
          style={{ background: "radial-gradient(calc(var(--hr) * 1.4) circle at var(--hx, 50%) var(--hy, 50%), color-mix(in srgb, var(--hb) 12%, transparent), transparent 70%)" }}
        />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}
