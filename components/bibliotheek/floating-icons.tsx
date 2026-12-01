import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Floating Icons
 *
 * Iconen of logo's die in een ring rond je content zweven, elk op een eigen
 * ritme. Voor integraties ("werkt met…"), tech stacks en partners. Puur CSS.
 */

export interface FloatingIconsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** De zwevende elementen (iconen, logo's). */
  items: React.ReactNode[];
  /** Straal van de ring, in % van de breedte en hoogte. */
  radius?: number;
}

export function FloatingIcons({ items, radius = 40, className, children, ...props }: FloatingIconsProps) {
  return (
    <div className={cn("relative isolate", className)} {...props}>
      {items.map((it, i) => {
        const hoek = (i / items.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <div
            key={i}
            className="absolute grid size-14 place-items-center rounded-2xl border border-neutral-200 bg-white text-neutral-700 shadow-lg motion-safe:animate-float-icon dark:border-white/10 dark:bg-neutral-900 dark:text-white/80 [&>svg]:size-6"
            style={{
              left: `${50 + Math.cos(hoek) * radius}%`,
              top: `${50 + Math.sin(hoek) * radius}%`,
              transform: "translate(-50%, -50%)",
              animationDelay: `${-i * 0.9}s`,
              animationDuration: `${5 + (i % 3)}s`,
            }}
          >
            {it}
          </div>
        );
      })}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
