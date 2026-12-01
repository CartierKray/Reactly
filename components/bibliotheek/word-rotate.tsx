"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Word Rotate
 *
 * Woorden die elkaar afwisselen: het oude woord glijdt omhoog en vervaagt,
 * het nieuwe komt van onderen scherp in beeld. De breedte groeit of krimpt
 * soepel mee, zodat de zin eromheen nooit verspringt.
 */

export interface WordRotateProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** De woorden die elkaar afwisselen. */
  words: string[];
  /** Tijd per woord in ms. */
  interval?: number;
  /** Klassen voor elk woord, bijvoorbeeld een kleurverloop. */
  wordClassName?: string;
}

const OVERGANG = "transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]";

export function WordRotate({ words, interval = 2600, className, wordClassName, ...props }: WordRotateProps) {
  const [index, setIndex] = React.useState(0);
  const vorige = React.useRef(-1);
  const maten = React.useRef<(HTMLSpanElement | null)[]>([]);
  const [breedtes, setBreedtes] = React.useState<number[]>([]);
  const sleutel = words.join("\u0000");

  // Meet elk woord, ook nadat het lettertype geladen is of de maat verandert.
  // offsetWidth is de echte breedte, ook als een ouder verschaald is (transform).
  React.useEffect(() => {
    const meet = () => setBreedtes(maten.current.map((el) => (el ? el.offsetWidth + 1 : 0)));
    meet();
    const ro = new ResizeObserver(meet);
    maten.current.forEach((el) => el && ro.observe(el));
    document.fonts?.ready.then(meet).catch(() => undefined);
    return () => ro.disconnect();
  }, [sleutel]);

  React.useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => {
        vorige.current = i;
        return (i + 1) % words.length;
      });
    }, interval);
    return () => window.clearInterval(id);
  }, [sleutel, words.length, interval]);

  const breedte = breedtes[index];

  return (
    <span className={cn("relative inline-block", className)} {...props}>
      <span className="sr-only">{words.join(", ")}</span>
      <span
        aria-hidden
        className="relative inline-block whitespace-nowrap align-baseline transition-[width] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [clip-path:inset(-0.2em_-0.3em)]"
        style={{ width: breedte ? `${breedte}px` : undefined }}
      >
        {/* Onzichtbaar het huidige woord: geeft hoogte en de juiste basislijn. */}
        <span className={cn("invisible", wordClassName)}>{words[index]}</span>
        {words.map((woord, i) => (
          <span
            key={`${woord}-${i}`}
            className={cn(
              "absolute left-0 top-0",
              OVERGANG,
              i === index
                ? "translate-y-0 opacity-100 blur-0"
                : i === vorige.current
                  ? "-translate-y-[0.9em] opacity-0 blur-[6px]"
                  : "translate-y-[0.9em] opacity-0 blur-[6px]",
              wordClassName,
            )}
          >
            {woord}
          </span>
        ))}
      </span>
      {/* Meetlat: elk woord los, onzichtbaar. */}
      <span aria-hidden className="pointer-events-none invisible absolute left-0 top-0 whitespace-nowrap">
        {words.map((woord, i) => (
          <span
            key={`${woord}-${i}`}
            ref={(el) => {
              maten.current[i] = el;
            }}
            className={cn("absolute left-0 top-0", wordClassName)}
          >
            {woord}
          </span>
        ))}
      </span>
    </span>
  );
}
