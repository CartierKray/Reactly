import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Animated Underline
 *
 * Links met een onderstreping die bij hover binnenglijdt: van links, vanuit
 * het midden, of als dikke markering achter de tekst. Puur CSS, ook voor
 * navigatie en lopende tekst.
 */

export interface AnimatedUnderlineProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "slide" | "center" | "highlight";
  /** Kleur van de lijn of markering. */
  color?: string;
}

export function AnimatedUnderline({ variant = "slide", color = "currentColor", className, children, style, ...props }: AnimatedUnderlineProps) {
  if (variant === "highlight") {
    return (
      <a
        className={cn("relative inline-block bg-[length:0%_40%] bg-[position:0_88%] bg-no-repeat transition-[background-size] duration-500 ease-[cubic-bezier(.2,.75,.2,1)] hover:bg-[length:100%_40%]", className)}
        style={{ ...style, backgroundImage: `linear-gradient(${color === "currentColor" ? "rgb(250 204 21 / 0.6)" : color}, ${color === "currentColor" ? "rgb(250 204 21 / 0.6)" : color})` }}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <a className={cn("group/ul relative inline-block", className)} style={style} {...props}>
      {children}
      <span
        aria-hidden
        className={cn(
          "absolute -bottom-0.5 left-0 h-[2px] w-full scale-x-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(.2,.75,.2,1)] group-hover/ul:scale-x-100 group-focus-visible/ul:scale-x-100",
          variant === "slide" ? "origin-right group-hover/ul:origin-left" : "origin-center",
        )}
        style={{ background: color }}
      />
    </a>
  );
}
