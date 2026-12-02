"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Line Reveal
 *
 * Een kop waarvan elke regel van onderen uit een masker omhoog schuift, één
 * voor één, zodra hij in beeld komt. Klassiek voor redactionele sites en
 * portfolio's; staat meteen goed bij "beweging verminderen".
 */

export interface LineRevealProps extends React.HTMLAttributes<HTMLElement> {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  /** Tijd tussen twee regels, in ms. */
  stagger?: number;
  /** Wachttijd voor de eerste regel, in ms. */
  delay?: number;
}

export function LineReveal({ lines, as = "h2", stagger = 120, delay = 0, className, ...props }: LineRevealProps) {
  const Tag = as as React.ElementType;
  const ref = React.useRef<HTMLElement>(null);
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
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} {...props}>
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((regel, i) => (
        <span key={i} aria-hidden className="block overflow-hidden pb-[0.08em]">
          <span
            className={cn("block transition-[translate,opacity] duration-[900ms] ease-[cubic-bezier(0.2,0.9,0.2,1)]", zien ? "translate-y-0 opacity-100" : "translate-y-[105%] opacity-0")}
            style={{ transitionDelay: `${delay + i * stagger}ms` }}
          >
            {regel}
          </span>
        </span>
      ))}
    </Tag>
  );
}
