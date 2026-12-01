import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Shimmer Button
 *
 * Een donkere knop met een lichtflits die er steeds overheen trekt, een
 * glanzende bovenrand en een gloed die bij hover opkomt. Puur CSS.
 */

export interface ShimmerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Kleur van de lichtflits. */
  shimmerColor?: string;
  /** Seconden tussen twee flitsen. */
  shimmerDuration?: number;
  /** Achtergrond van de knop (kleur of verloop). */
  background?: string;
  /** Kleur van de gloed bij hover, als "r g b". */
  glow?: string;
}

export const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(function ShimmerButton(
  {
    shimmerColor = "#ffffff",
    shimmerDuration = 3,
    background = "linear-gradient(180deg, #26262b 0%, #0c0c0f 100%)",
    glow = "99 102 241",
    className,
    style,
    children,
    ...props
  },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(
        "group/shimmer relative isolate inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-sm font-medium text-white",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_10px_30px_-12px_rgb(0_0_0/0.7)] transition-[transform,box-shadow] duration-300",
        "hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.28),0_16px_44px_-12px_rgb(var(--shimmer-glow)/0.7)] active:scale-[0.97]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--shimmer-glow))] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-neutral-950",
        className,
      )}
      style={{ background, ["--shimmer-glow" as string]: glow, ...style }}
      {...props}
    >
      {/* De lichtflits */}
      <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
        <span
          className="absolute inset-y-0 left-0 w-2/5 motion-safe:animate-shimmer-sweep"
          style={{ background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${shimmerColor} 38%, transparent), transparent)`, animationDuration: `${shimmerDuration}s` }}
        />
      </span>
      {/* Gloed onderin en een rand die oplicht */}
      <span aria-hidden className="pointer-events-none absolute inset-x-5 bottom-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-70" />
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15 transition-colors duration-300 group-hover/shimmer:ring-white/30" />
      {children}
    </button>
  );
});
