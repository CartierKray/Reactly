import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Glow Card
 *
 * Een kaart met een rand van draaiend kleurlicht en een zachte halo
 * erachter, die bij hover opgloeit. Ideaal om één optie uit te lichten, zoals
 * je populairste pakket. Puur CSS.
 */

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kleuren van het licht, rond de kaart. */
  colors?: string[];
  /** Seconden per rondje. */
  duration?: number;
  /** Klassen voor het binnenvlak van de kaart. */
  contentClassName?: string;
}

export function GlowCard({
  colors = ["#6366f1", "#ec4899", "#f59e0b", "#22d3ee"],
  duration = 6,
  className,
  contentClassName,
  children,
  ...props
}: GlowCardProps) {
  const licht = {
    background: `conic-gradient(from var(--glow-angle), ${[...colors, colors[0]].join(", ")})`,
    animationDuration: `${duration}s`,
  } as React.CSSProperties;

  return (
    <div className={cn("group/glow relative isolate rounded-3xl", className)} {...props}>
      <div aria-hidden className="absolute -inset-1 -z-10 rounded-[inherit] opacity-50 blur-xl transition-opacity duration-500 group-hover/glow:opacity-90 motion-safe:animate-glow-spin" style={licht} />
      <div aria-hidden className="absolute -inset-px -z-10 rounded-[inherit] motion-safe:animate-glow-spin" style={licht} />
      <div className={cn("relative h-full rounded-[inherit] bg-white p-6 dark:bg-neutral-950", contentClassName)}>{children}</div>
    </div>
  );
}
