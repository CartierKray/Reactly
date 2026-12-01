import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Gradient Text
 *
 * Tekst met een kleurverloop dat traag door de letters stroomt. Werkt op elk
 * element (h1, span, p) en blijft gewone, selecteerbare tekst. Staat stil bij
 * "beweging verminderen".
 */

export interface GradientTextProps extends React.HTMLAttributes<HTMLElement> {
  /** De kleuren van het verloop. */
  colors?: string[];
  /** Seconden per golf. */
  duration?: number;
  /** Het element: "span" (standaard), "h1", "h2", "h3" of "p". */
  as?: "span" | "h1" | "h2" | "h3" | "p";
}

export function GradientText({ colors = ["#6366f1", "#ec4899", "#f59e0b", "#22d3ee"], duration = 6, as: Tag = "span", className, style, children, ...props }: GradientTextProps) {
  const verloop = [...colors, colors[0]].join(", ");
  return (
    <Tag
      className={cn("inline-block bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-gradient-flow", className)}
      style={{ ...style, backgroundImage: `linear-gradient(90deg, ${verloop})`, animationDuration: `${duration}s` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
