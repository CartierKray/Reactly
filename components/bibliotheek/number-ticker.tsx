"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Number Ticker
 *
 * Een getal dat soepel optelt zodra het in beeld komt, met de opmaak van je
 * taal (1.284.000 in het Nederlands). Schermlezers horen meteen het
 * eindgetal; bij "beweging verminderen" staat het er direct.
 */

export interface NumberTickerProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Het getal waar de teller op eindigt. */
  value: number;
  /** Het getal waar de teller begint. */
  from?: number;
  /** Duur van het optellen in ms. */
  duration?: number;
  /** Wachttijd in ms nadat het getal in beeld kwam. */
  delay?: number;
  /** Aantal decimalen. */
  decimals?: number;
  /** Taal voor de opmaak, bijvoorbeeld "nl-NL" of "en-US". */
  locale?: string;
  /** Tekst voor het getal, bijvoorbeeld "€ ". */
  prefix?: string;
  /** Tekst na het getal, bijvoorbeeld "%". */
  suffix?: string;
}

/** Snel beginnen, zacht uitlopen. */
const uitlopen = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

export function NumberTicker({
  value,
  from = 0,
  duration = 2000,
  delay = 0,
  decimals = 0,
  locale = "nl-NL",
  prefix = "",
  suffix = "",
  className,
  ...props
}: NumberTickerProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [stand, setStand] = React.useState(from);
  const opmaak = React.useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
    [locale, decimals],
  );

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStand(value);
      return;
    }
    let frame = 0;
    let wacht = 0;
    let vangnet = 0;
    const tel = () => {
      const begin = performance.now();
      const tik = (nu: number) => {
        const p = Math.min(1, (nu - begin) / duration);
        setStand(from + (value - from) * uitlopen(p));
        if (p < 1) frame = requestAnimationFrame(tik);
      };
      frame = requestAnimationFrame(tik);
      // Vangnet: in een tabblad op de achtergrond pauzeert requestAnimationFrame.
      vangnet = window.setTimeout(() => {
        cancelAnimationFrame(frame);
        setStand(value);
      }, duration + 250);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        wacht = window.setTimeout(tel, delay);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      clearTimeout(wacht);
      clearTimeout(vangnet);
    };
  }, [value, from, duration, delay]);

  return (
    <span className={cn("inline-block tabular-nums", className)} {...props}>
      <span ref={ref} aria-hidden>
        {prefix}
        {opmaak.format(stand)}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {opmaak.format(value)}
        {suffix}
      </span>
    </span>
  );
}
