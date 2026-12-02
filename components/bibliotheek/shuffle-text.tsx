"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Shuffle Text
 *
 * De letters liggen eerst door elkaar en schuiven, zodra de kop in beeld
 * komt, één voor één naar hun plek. Speels voor een kop of logo; schermlezers
 * lezen gewoon de tekst. Staat meteen goed bij "beweging verminderen".
 */

export interface ShuffleTextProps extends React.HTMLAttributes<HTMLElement> {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  /** Tijd tussen twee letters in ms. */
  stagger?: number;
}

function hussel(n: number, zaad: number) {
  const lijst = Array.from({ length: n }, (_, i) => i);
  let s = zaad || 1;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [lijst[i], lijst[j]] = [lijst[j], lijst[i]];
  }
  return lijst;
}

export function ShuffleText({ text, as = "h2", stagger = 45, className, ...props }: ShuffleTextProps) {
  const Tag = as as React.ElementType;
  const ref = React.useRef<HTMLElement>(null);
  const [zien, setZien] = React.useState(false);
  const letters = text.split("");
  const volgorde = hussel(letters.length, text.length * 97 + 13);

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
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={cn("whitespace-pre-wrap", className)} {...props}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {letters.map((l, i) => (
          <span
            key={i}
            className={cn("inline-block transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.9,0.2,1)]", !zien && "opacity-40")}
            style={{
              transform: zien ? "none" : `translate(${(volgorde[i] - i) * 0.6}em, ${((volgorde[i] % 3) - 1) * 0.35}em)`,
              transitionDelay: zien ? `${i * stagger}ms` : "0ms",
            }}
          >
            {l === " " ? " " : l}
          </span>
        ))}
      </span>
    </Tag>
  );
}
