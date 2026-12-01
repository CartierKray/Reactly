import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Split Hover Text
 *
 * Een woord waarvan de letters bij hover één voor één omhoog springen en
 * vervangen worden door een tweede laag in een accentkleur. Voor menu's en
 * grote links. Puur CSS.
 */

export interface SplitHoverTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  text: string;
  /** Kleur van de tweede laag. */
  color?: string;
  /** Tijd tussen twee letters in ms. */
  stagger?: number;
}

export function SplitHoverText({ text, color = "#6366f1", stagger = 25, className, ...props }: SplitHoverTextProps) {
  const letters = Array.from(text);
  return (
    <span aria-label={text} className={cn("group/split relative inline-flex overflow-hidden leading-[1.1]", className)} {...props}>
      {letters.map((l, i) => (
        <span key={i} aria-hidden className="relative inline-block">
          <span
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover/split:-translate-y-full"
            style={{ transitionDelay: `${i * stagger}ms` }}
          >
            {l === " " ? " " : l}
          </span>
          <span
            className="absolute left-0 top-full inline-block transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover/split:-translate-y-full"
            style={{ transitionDelay: `${i * stagger}ms`, color }}
          >
            {l === " " ? " " : l}
          </span>
        </span>
      ))}
    </span>
  );
}
