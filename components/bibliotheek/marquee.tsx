import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Marquee
 *
 * Een eindeloze, naadloze band: voor logo's, reviews of wat je maar wilt.
 * Horizontaal of verticaal, beide kanten op, stopt bij hover en vervaagt aan
 * de randen. Puur CSS.
 */

export interface MarqueeProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Laat de band de andere kant op lopen. */
  reverse?: boolean;
  /** Verticaal in plaats van horizontaal. */
  vertical?: boolean;
  /** Stop met bewegen zolang de muis erop staat. */
  pauseOnHover?: boolean;
  /** Seconden voor één volle ronde. */
  duration?: number;
  /** Ruimte tussen de items (elke CSS-lengte). */
  gap?: string;
  /** Hoe vaak de inhoud herhaald wordt; minimaal 2 voor een naadloze lus. */
  repeat?: number;
  /** Laat de randen vervagen. */
  fade?: boolean;
}

export function Marquee({
  reverse = false,
  vertical = false,
  pauseOnHover = true,
  duration = 40,
  gap = "1rem",
  repeat = 2,
  fade = true,
  className,
  style,
  children,
  ...props
}: MarqueeProps) {
  const masker = fade
    ? `linear-gradient(${vertical ? "to bottom" : "to right"}, transparent, #000 12%, #000 88%, transparent)`
    : undefined;

  return (
    <div
      className={cn("group/marquee flex overflow-hidden", vertical ? "flex-col" : "flex-row", className)}
      style={{ gap, ["--marquee-gap" as string]: gap, ["--marquee-duration" as string]: `${duration}s`, maskImage: masker, WebkitMaskImage: masker, ...style }}
      {...props}
    >
      {Array.from({ length: Math.max(2, repeat) }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            "flex shrink-0 justify-around",
            vertical ? "flex-col motion-safe:animate-marquee-vertical" : "flex-row motion-safe:animate-marquee",
            pauseOnHover && "group-hover/marquee:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
          style={{ gap }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
