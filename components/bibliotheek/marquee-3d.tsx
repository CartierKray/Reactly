import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Marquee 3D
 *
 * Een schuin gekantelde wand van kaarten in kolommen die om en om omhoog en
 * omlaag schuiven, met perspectief. Indrukwekkend achter een hero of om veel
 * werk tegelijk te tonen. Puur CSS, pauzeert bij hover.
 */

export interface Marquee3DProps extends React.HTMLAttributes<HTMLDivElement> {
  items: React.ReactNode[];
  /** Aantal kolommen. */
  columns?: number;
  /** Seconden per rondgang. */
  duration?: number;
}

export function Marquee3D({ items, columns = 4, duration = 30, className, ...props }: Marquee3DProps) {
  const kolommen = Array.from({ length: columns }, (_, k) => items.filter((_, i) => i % columns === k));
  return (
    <div className={cn("group relative overflow-hidden [perspective:1000px]", className)} {...props}>
      <div className="absolute left-1/2 top-1/2 flex w-[140%] -translate-x-1/2 -translate-y-1/2 gap-4 [transform:rotateX(38deg)_rotateZ(-22deg)_rotateY(6deg)] [transform-style:preserve-3d]">
        {kolommen.map((kol, k) => (
          <div key={k} className="flex-1 overflow-hidden">
            <div
              className="flex flex-col gap-4 motion-safe:animate-marquee3d group-hover:[animation-play-state:paused]"
              style={{ animationDuration: `${duration + k * 4}s`, animationDirection: k % 2 ? "reverse" : "normal" }}
            >
              {[...kol, ...kol].map((item, i) => (
                <div key={i} aria-hidden={i >= kol.length || undefined}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
