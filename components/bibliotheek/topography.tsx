import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Topography
 *
 * Hoogtelijnen zoals op een wandelkaart: rondom een paar toppen golven de
 * lijnen in onregelmatige ringen, en het geheel schuift heel traag. Wordt op
 * de server berekend (vaste vorm per zaad), puur SVG en CSS.
 */

export interface TopographyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Andere vorm: kies een ander getal. */
  seed?: number;
  /** Aantal ringen per top. */
  rings?: number;
}

function willekeurig(zaad: number) {
  let s = zaad % 2147483647 || 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function ring(cx: number, cy: number, r: number, f: number[]) {
  const n = 48;
  const p = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const k = 1 + 0.16 * Math.sin(3 * a + f[0]) + 0.09 * Math.sin(5 * a + f[1]) + 0.05 * Math.sin(8 * a + f[2]);
    return [cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k * 0.8] as const;
  });
  const r2 = (v: number) => Math.round(v * 10) / 10;
  let d = `M${r2(p[0][0])},${r2(p[0][1])}`;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = p[(i - 1 + n) % n];
    const [x1, y1] = p[i];
    const [x2, y2] = p[(i + 1) % n];
    const [x3, y3] = p[(i + 2) % n];
    d += ` C${r2(x1 + (x2 - x0) / 6)},${r2(y1 + (y2 - y0) / 6)} ${r2(x2 - (x3 - x1) / 6)},${r2(y2 - (y3 - y1) / 6)} ${r2(x2)},${r2(y2)}`;
  }
  return d + "Z";
}

export function Topography({ seed = 7, rings = 9, className, children, ...props }: TopographyProps) {
  const kans = willekeurig(seed * 9301 + 49297);
  const toppen = Array.from({ length: 3 }, () => ({ x: 120 + kans() * 760, y: 80 + kans() * 340, f: [kans() * 6, kans() * 6, kans() * 6] }));
  const paden = toppen.flatMap((t) => Array.from({ length: rings }, (_, i) => ring(t.x, t.y, 18 + i * 30, t.f.map((v) => v + i * 0.35))));
  return (
    <div className={cn("relative isolate overflow-hidden", className)} {...props}>
      <svg aria-hidden viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 -z-10 size-full text-neutral-300 dark:text-white/15">
        <g className="motion-safe:animate-topo-drift" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke">
          {paden.map((d, i) => (
            <path key={i} d={d} strokeOpacity={i % rings === 0 ? 0.9 : 0.55} />
          ))}
        </g>
      </svg>
      {children}
    </div>
  );
}
