"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Morphing Text
 *
 * Woorden die in elkaar overvloeien: het oude woord vervaagt terwijl het
 * nieuwe scherp wordt, en een SVG-filter maakt van de overgang één vloeiende
 * vorm. Bij "beweging verminderen" wisselen de woorden zonder overgang.
 */

export interface MorphingTextProps extends React.HTMLAttributes<HTMLDivElement> {
  texts: string[];
  /** Duur van een overgang in seconden. */
  morphTime?: number;
  /** Pauze per woord in seconden. */
  cooldown?: number;
}

export function MorphingText({ texts, morphTime = 1.2, cooldown = 1.8, className, ...props }: MorphingTextProps) {
  const een = React.useRef<HTMLSpanElement>(null);
  const twee = React.useRef<HTMLSpanElement>(null);
  const id = `morph-${React.useId().replace(/:/g, "")}`;
  const sleutel = texts.join("\u0000");

  React.useEffect(() => {
    const a = een.current;
    const b = twee.current;
    const lijst = sleutel.split("\u0000");
    if (!a || !b || !lijst.length) return;
    let index = 0;
    let morph = 0;
    let wacht = cooldown;
    let vorige = performance.now();
    let frame = 0;

    const zet = (f: number) => {
      b.style.filter = `blur(${Math.min(8 / Math.max(f, 0.0001) - 8, 100)}px)`;
      b.style.opacity = `${Math.pow(f, 0.4) * 100}%`;
      const g = 1 - f;
      a.style.filter = `blur(${Math.min(8 / Math.max(g, 0.0001) - 8, 100)}px)`;
      a.style.opacity = `${Math.pow(g, 0.4) * 100}%`;
      a.textContent = lijst[index % lijst.length];
      b.textContent = lijst[(index + 1) % lijst.length];
    };
    const rust = () => {
      morph = 0;
      b.style.filter = "";
      b.style.opacity = "100%";
      a.style.filter = "";
      a.style.opacity = "0%";
    };

    a.textContent = lijst[lijst.length - 1];
    b.textContent = lijst[0];
    rust();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setInterval(() => {
        index++;
        b.textContent = lijst[index % lijst.length];
      }, (morphTime + cooldown) * 1000);
      return () => window.clearInterval(t);
    }

    const stap = (nu: number) => {
      frame = requestAnimationFrame(stap);
      const verder = wacht > 0;
      const dt = (nu - vorige) / 1000;
      vorige = nu;
      wacht -= dt;
      if (wacht <= 0) {
        if (verder) index++;
        morph -= wacht;
        wacht = 0;
        let f = morph / morphTime;
        if (f > 1) {
          wacht = cooldown;
          f = 1;
        }
        zet(f);
      } else {
        rust();
      }
    };
    frame = requestAnimationFrame(stap);
    return () => cancelAnimationFrame(frame);
  }, [sleutel, morphTime, cooldown]);

  return (
    <div className={cn("relative mx-auto h-16 w-full max-w-3xl text-center text-5xl font-semibold leading-none tracking-tight md:h-24 md:text-7xl", className)} {...props}>
      <div aria-hidden className="absolute inset-0" style={{ filter: `url(#${id}) blur(0.6px)` }}>
        <span ref={een} className="absolute inset-x-0 top-0 m-auto inline-block w-full" />
        <span ref={twee} className="absolute inset-x-0 top-0 m-auto inline-block w-full" />
      </div>
      <span className="sr-only">{texts.join(", ")}</span>
      <svg aria-hidden className="absolute size-0">
        <defs>
          <filter id={id}>
            <feColorMatrix in="SourceGraphic" type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 255 -140" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}
