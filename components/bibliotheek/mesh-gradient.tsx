import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Mesh Gradient
 *
 * Vier zachte kleurvlekken die traag door elkaar drijven, met een vleugje
 * filmkorrel erover: de rijke, levende achtergrond van moderne productsites.
 * Puur CSS, staat stil bij "beweging verminderen".
 */

export interface MeshGradientProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Tot vier kleuren voor de vlekken. */
  colors?: string[];
  /** Snelheid (1 is rustig, 2 is twee keer zo snel). */
  speed?: number;
  /** Filmkorrel over het verloop. */
  grain?: boolean;
}

const PLEK: React.CSSProperties[] = [
  { left: "-12%", top: "-18%", ["--mx" as string]: "14%", ["--my" as string]: "12%" },
  { right: "-16%", top: "-8%", ["--mx" as string]: "-12%", ["--my" as string]: "14%" },
  { left: "8%", bottom: "-28%", ["--mx" as string]: "16%", ["--my" as string]: "-12%" },
  { right: "2%", bottom: "-22%", ["--mx" as string]: "-14%", ["--my" as string]: "-10%" },
];

const KORREL =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export function MeshGradient({ colors = ["#6366f1", "#ec4899", "#22d3ee", "#f59e0b"], speed = 1, grain = true, className, children, ...props }: MeshGradientProps) {
  return (
    <div className={cn("relative isolate overflow-hidden bg-neutral-950", className)} {...props}>
      <div aria-hidden className="absolute inset-0 -z-10">
        {colors.slice(0, 4).map((kleur, i) => (
          <div
            key={i}
            className="absolute size-[62%] rounded-full opacity-75 blur-[70px] motion-safe:animate-mesh-drift"
            style={{ ...PLEK[i], background: kleur, animationDuration: `${(18 + i * 5) / speed}s`, animationDelay: `${-i * 4}s` }}
          />
        ))}
        {grain && <div className="absolute inset-0 opacity-[0.18] mix-blend-overlay" style={{ backgroundImage: KORREL }} />}
      </div>
      {children}
    </div>
  );
}
