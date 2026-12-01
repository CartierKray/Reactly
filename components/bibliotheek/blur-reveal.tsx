"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Blur Reveal
 *
 * Een zin die woord voor woord scherp wordt zodra hij in beeld komt: elk
 * woord komt uit een waas omhoog. Zonder JavaScript of met "beweging
 * verminderen" staat de tekst er gewoon.
 */

export interface BlurRevealProps extends React.HTMLAttributes<HTMLElement> {
  /** De tekst die verschijnt. */
  text: string;
  /** Het element, bijvoorbeeld "h2" of "p". */
  as?: React.ElementType;
  /** Tijd tussen twee woorden in ms. */
  stagger?: number;
  /** Wachttijd voordat het eerste woord verschijnt, in ms. */
  delay?: number;
  /** Klassen voor elk woord. */
  wordClassName?: string;
}

const useIsoLayoutEffect = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect;

export function BlurReveal({ text, as: Tag = "p", stagger = 70, delay = 0, className, wordClassName, ...props }: BlurRevealProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [stand, setStand] = React.useState<"statisch" | "wacht" | "zichtbaar">("statisch");

  // Voor de eerste verf: verbergen en wachten tot de tekst in beeld komt.
  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setStand("wacht");
  }, []);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || stand !== "wacht") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setStand("zichtbaar");
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stand]);

  return (
    <Tag ref={ref} className={className} aria-label={text} {...props}>
      {text.split(" ").map((woord, i) => (
        <React.Fragment key={i}>
          <span
            aria-hidden
            className={cn("inline-block", stand === "wacht" && "opacity-0", stand === "zichtbaar" && "animate-blur-in", wordClassName)}
            style={stand === "zichtbaar" ? { animationDelay: `${delay + i * stagger}ms` } : undefined}
          >
            {woord}
          </span>{" "}
        </React.Fragment>
      ))}
    </Tag>
  );
}
