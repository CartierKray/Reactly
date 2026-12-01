import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Text Shimmer
 *
 * Tekst met een glans die er steeds overheen loopt, zoals bij een AI die aan
 * het nadenken is. Puur CSS; de kleuren volgen licht en donker vanzelf.
 */

export interface TextShimmerProps extends React.HTMLAttributes<HTMLElement> {
  /** Het element dat gerenderd wordt, bijvoorbeeld "h2" of "p". */
  as?: React.ElementType;
  /** Seconden per glans. */
  duration?: number;
  /** Breedte van de glans, in procent van de tekst. */
  spread?: number;
}

export function TextShimmer({ as: Tag = "span", duration = 2.4, spread = 12, className, style, children, ...props }: TextShimmerProps) {
  return (
    <Tag
      className={cn(
        "inline-block bg-clip-text bg-no-repeat text-transparent [--shimmer-base:#8a8a8a] [--shimmer-glow:#0a0a0a] dark:[--shimmer-base:#6f6f6f] dark:[--shimmer-glow:#ffffff] motion-safe:animate-text-shimmer",
        className,
      )}
      style={{
        backgroundImage: `linear-gradient(100deg, var(--shimmer-base) ${50 - spread / 2}%, var(--shimmer-glow) 50%, var(--shimmer-base) ${50 + spread / 2}%)`,
        backgroundSize: "300% 100%",
        backgroundPosition: "100% 0",
        animationDuration: `${duration}s`,
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
