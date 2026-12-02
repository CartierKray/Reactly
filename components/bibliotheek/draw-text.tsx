"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Draw Text
 *
 * Een woord dat zichzelf schrijft: eerst tekent de omtrek van elke letter
 * zich, daarna loopt de vulling in. Een SVG die zich aan de tekst aanpast,
 * met elk lettertype en elke kleur (via je tekstkleur).
 */

export interface DrawTextProps extends React.SVGAttributes<SVGSVGElement> {
  text: string;
  /** Duur van het tekenen in seconden. */
  duration?: number;
  strokeWidth?: number;
}

export function DrawText({ text, duration = 2.6, strokeWidth = 1.2, className, ...props }: DrawTextProps) {
  const tekst = React.useRef<SVGTextElement>(null);
  const [vak, setVak] = React.useState(`0 0 ${Math.max(1, text.length) * 52} 100`);

  React.useEffect(() => {
    const el = tekst.current;
    if (!el) return;
    const meet = () => {
      try {
        const b = el.getBBox();
        if (b.width) setVak(`${b.x - 4} ${b.y - 4} ${b.width + 8} ${b.height + 8}`);
      } catch {
        /* nog niet gerenderd */
      }
    };
    meet();
    document.fonts?.ready.then(meet).catch(() => {});
  }, [text]);

  return (
    <svg viewBox={vak} role="img" aria-label={text} className={cn("h-auto w-full overflow-visible", className)} {...props}>
      <text
        ref={tekst}
        x="0"
        y="84"
        strokeWidth={strokeWidth}
        className="fill-current stroke-current text-[84px] font-semibold [stroke-dasharray:1200] motion-safe:animate-draw-text"
        style={{ animationDuration: `${duration}s` }}
      >
        {text}
      </text>
    </svg>
  );
}
