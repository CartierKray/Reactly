"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Highlight Text
 *
 * Een markeerstift die over een woord trekt zodra het in beeld komt, ook
 * netjes over meerdere regels. Voor het ene woord in je kop dat ertoe doet.
 */

export interface HighlightTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Kleur van de markering (elke CSS-kleur). */
  color?: string;
  /** Duur van het trekken in ms. */
  duration?: number;
  /** Wachttijd in ms nadat het woord in beeld kwam. */
  delay?: number;
}

export function HighlightText({ color = "rgb(250 204 21 / 0.55)", duration = 900, delay = 150, className, style, children, ...props }: HighlightTextProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [aan, setAan] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAan(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setAan(true);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={cn("rounded-[0.2em] bg-no-repeat px-[0.12em] [box-decoration-break:clone] [-webkit-box-decoration-break:clone]", className)}
      style={{
        backgroundImage: `linear-gradient(100deg, ${color}, ${color})`,
        backgroundSize: aan ? "100% 42%" : "0% 42%",
        backgroundPosition: "0 88%",
        transition: `background-size ${duration}ms cubic-bezier(0.65, 0, 0.35, 1) ${delay}ms`,
        ...style,
      }}
      {...props}
    >
      {children}
    </span>
  );
}
