import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Light Beams
 *
 * Lichtstralen die langs de lijnen van een raster naar beneden vallen, elk op
 * een eigen tempo. Geeft een technische, levende achtergrond voor een hero
 * of een sectie over je product. Puur CSS.
 */

export interface LightBeamsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Aantal stralen. */
  count?: number;
  /** Kleur van de stralen. */
  color?: string;
  /** Gemiddelde duur van een val in seconden. */
  duration?: number;
}

/** Vast "willekeurig" getal tussen 0 en 1, zodat server en browser gelijk renderen. */
function ruis(i: number, n: number) {
  const x = Math.sin((i + 1) * 91.17 + n * 13.73) * 43758.5453;
  return x - Math.floor(x);
}

export function LightBeams({ count = 8, color = "#22d3ee", duration = 6, className, children, ...props }: LightBeamsProps) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,#000_40%,transparent_85%)]">
        {Array.from({ length: count }, (_, i) => {
          const links = ((i + 0.5) / count) * 100;
          return (
            <span key={i} className="absolute inset-y-0 w-px bg-black/[0.06] dark:bg-white/[0.07]" style={{ left: `${links}%` }}>
              <span
                className="absolute inset-0 bg-no-repeat motion-safe:animate-beam-fall"
                style={{
                  backgroundImage: `linear-gradient(to bottom, transparent, ${color}, transparent)`,
                  backgroundSize: "100% 22%",
                  animationDuration: `${(duration * (0.7 + ruis(i, 1) * 0.8)).toFixed(2)}s`,
                  animationDelay: `${(-ruis(i, 2) * duration).toFixed(2)}s`,
                  filter: `drop-shadow(0 0 6px ${color})`,
                }}
              />
            </span>
          );
        })}
      </div>
      {children}
    </div>
  );
}
