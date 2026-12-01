import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Halo Button
 *
 * Een knop met een lichtrand die rond blijft draaien en een halo die bij
 * hover opgloeit. Voor die ene actie die niemand mag missen. Puur CSS.
 */

export interface HaloButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Kleuren van de lichtrand. */
  colors?: string[];
  /** Seconden per rondje. */
  duration?: number;
}

export const HaloButton = React.forwardRef<HTMLButtonElement, HaloButtonProps>(function HaloButton(
  { colors = ["#a855f7", "#22d3ee", "#f472b6"], duration = 3, className, children, ...props },
  ref,
) {
  const licht = {
    background: `conic-gradient(from var(--halo-angle), transparent 0deg, ${colors.join(", ")}, transparent 300deg)`,
    animationDuration: `${duration}s`,
  } as React.CSSProperties;

  return (
    <button
      ref={ref}
      className={cn(
        "group/halo relative isolate inline-flex h-12 items-center justify-center rounded-full p-px text-sm font-medium text-white transition-transform duration-300 active:scale-[0.97]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950",
        className,
      )}
      {...props}
    >
      <span aria-hidden className="absolute inset-0 -z-10 rounded-[inherit] opacity-0 blur-lg transition-opacity duration-500 group-hover/halo:opacity-80 motion-safe:animate-halo-spin" style={licht} />
      <span aria-hidden className="absolute inset-0 -z-10 rounded-[inherit] motion-safe:animate-halo-spin" style={licht} />
      <span className="relative inline-flex h-full items-center gap-2 rounded-[inherit] bg-neutral-950 px-7 shadow-[inset_0_1px_0_rgb(255_255_255/0.12)]">
        {children}
      </span>
    </button>
  );
});
