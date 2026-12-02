"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Scribble Highlight
 *
 * Een handgetekende streep onder, of een cirkel om, een woord, die zichzelf
 * tekent zodra hij in beeld komt. Voor de ene zin die je wilt laten opvallen.
 * SVG met een getekende lijn, past zich aan elke woordlengte aan.
 */

export interface ScribbleHighlightProps extends React.HTMLAttributes<HTMLSpanElement> {
  type?: "underline" | "circle";
  color?: string;
  /** Wachttijd voor het tekenen, in ms. */
  delay?: number;
}

const PADEN = {
  underline: "M3 26 C 40 18, 90 22, 130 19 S 185 17, 197 21",
  circle: "M108 4 C 46 2, 6 10, 5 21 C 4 33, 60 38, 104 37 C 158 36, 196 30, 195 19 C 194 8, 150 3, 92 6",
};

export function ScribbleHighlight({ type = "underline", color = "#f59e0b", delay = 300, className, children, ...props }: ScribbleHighlightProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [zien, setZien] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setZien(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setZien(true);
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <span ref={ref} className={cn("relative inline-block whitespace-nowrap", className)} {...props}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 200 40"
        preserveAspectRatio="none"
        className={cn("pointer-events-none absolute overflow-visible", type === "underline" ? "-bottom-[0.3em] left-0 h-[0.55em] w-full" : "-inset-x-[0.35em] -inset-y-[0.25em] h-[calc(100%+0.5em)] w-[calc(100%+0.7em)]")}
      >
        <path
          d={PADEN[type]}
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          strokeDasharray="1"
          style={{ strokeDashoffset: zien ? 0 : 1, transition: `stroke-dashoffset 900ms cubic-bezier(0.6,0,0.2,1) ${delay}ms` }}
        />
      </svg>
    </span>
  );
}
