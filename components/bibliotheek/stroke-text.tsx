import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Stroke Text
 *
 * Grote, alleen omlijnde letters die bij hover van links naar rechts
 * vollopen met kleur. Puur CSS (text-stroke en background-clip), dus ook
 * als servercomponent. De kleur komt van je tekstkleur.
 */

export interface StrokeTextProps extends React.HTMLAttributes<HTMLElement> {
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Dikte van de lijn in px. */
  strokeWidth?: number;
  /** Kleur van de vulling; standaard de tekstkleur. */
  fillColor?: string;
}

export function StrokeText({ as = "h2", strokeWidth = 1.5, fillColor, className, children, style, ...props }: StrokeTextProps) {
  const Tag = as as React.ElementType;
  const vulling = fillColor ?? "currentColor";
  return (
    <Tag
      className={cn(
        "cursor-default bg-no-repeat font-bold tracking-tight transition-[background-size] duration-700 ease-[cubic-bezier(0.6,0,0.2,1)] [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] [background-clip:text] [background-size:0%_100%] hover:[background-size:100%_100%]",
        className,
      )}
      style={{ WebkitTextStroke: `${strokeWidth}px currentColor`, backgroundImage: `linear-gradient(${vulling}, ${vulling})`, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
