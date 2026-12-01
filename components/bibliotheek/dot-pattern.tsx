import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Dot Pattern
 *
 * Een fijn raster van stippen als SVG-patroon, dat naar de randen vervaagt,
 * met optioneel een zachte gloed in het midden. Scherp op elk scherm, zonder
 * JavaScript en zonder plaatjes.
 */

export interface DotPatternProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Afstand tussen de stippen in px. */
  gap?: number;
  /** Straal van een stip in px. */
  radius?: number;
  /** Vervaag het patroon naar de randen. */
  fade?: boolean;
  /** Kleur van de gloed in het midden; leeg is geen gloed. */
  glow?: string;
  /** Klassen voor de stippen, bijvoorbeeld "fill-sky-500/40". */
  dotClassName?: string;
}

export function DotPattern({ gap = 18, radius = 1, fade = true, glow, dotClassName, className, ...props }: DotPatternProps) {
  const id = `dots-${React.useId().replace(/:/g, "")}`;
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} {...props}>
      <svg
        className={cn(
          "absolute inset-0 size-full fill-neutral-400/60 dark:fill-white/25",
          fade && "[mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_72%)]",
          dotClassName,
        )}
      >
        <defs>
          <pattern id={id} width={gap} height={gap} patternUnits="userSpaceOnUse">
            <circle cx={gap / 2} cy={gap / 2} r={radius} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
      {glow && (
        <div
          className="absolute left-1/2 top-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70 blur-3xl"
          style={{ background: `radial-gradient(closest-side, ${glow}, transparent)` }}
        />
      )}
    </div>
  );
}
