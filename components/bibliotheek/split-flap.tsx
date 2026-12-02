"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Split Flap
 *
 * Een klapbord zoals op het station: elke letter bladert door het alfabet
 * tot hij op zijn plek valt, daarna volgt het volgende woord. Hoofdletters,
 * cijfers en een paar leestekens.
 */

export interface SplitFlapProps extends React.HTMLAttributes<HTMLDivElement> {
  words: string[];
  /** Aantal vakjes; standaard het langste woord. */
  length?: number;
  /** Pauze per woord in ms. */
  interval?: number;
  /** Milliseconden per klap. */
  speed?: number;
}

const TEKENS = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.-:!?&";

export function SplitFlap({ words, length, interval = 2600, speed = 55, className, ...props }: SplitFlapProps) {
  const sleutel = words.join("\u0000");
  const n = length ?? Math.max(1, ...words.map((w) => w.length));
  const norm = React.useCallback(
    (w: string) =>
      w
        .toUpperCase()
        .split("")
        .map((c) => (TEKENS.includes(c) ? c : " "))
        .join("")
        .padEnd(n, " ")
        .slice(0, n),
    [n],
  );
  const huidig = React.useRef(norm(words[0] ?? ""));
  const [tekens, setTekens] = React.useState(huidig.current);
  const [woord, setWoord] = React.useState(0);

  React.useEffect(() => {
    const lijst = sleutel.split("\u0000");
    const doel = norm(lijst[woord % lijst.length] ?? "");
    let t = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      huidig.current = doel;
      setTekens(doel);
      t = window.setTimeout(() => setWoord((w) => w + 1), interval);
      return () => window.clearTimeout(t);
    }
    const tik = () => {
      const nu = huidig.current;
      if (nu === doel) {
        t = window.setTimeout(() => setWoord((w) => w + 1), interval);
        return;
      }
      const volgende = nu
        .split("")
        .map((c, i) => (c === doel[i] ? c : TEKENS[(Math.max(0, TEKENS.indexOf(c)) + 1) % TEKENS.length]))
        .join("");
      huidig.current = volgende;
      setTekens(volgende);
      t = window.setTimeout(tik, speed);
    };
    t = window.setTimeout(tik, speed);
    return () => window.clearTimeout(t);
  }, [woord, sleutel, norm, interval, speed]);

  return (
    <div role="img" aria-label={words[woord % words.length]} className={cn("inline-flex gap-1 [perspective:400px]", className)} {...props}>
      {tekens.split("").map((c, i) => (
        <span
          key={i}
          aria-hidden
          className="relative grid h-14 w-10 place-items-center overflow-hidden rounded-md bg-neutral-900 font-mono text-3xl font-bold text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.4),0_6px_14px_-6px_rgba(0,0,0,0.5)] dark:bg-neutral-800"
        >
          <span key={c} className="motion-safe:animate-flap">
            {c === " " ? " " : c}
          </span>
          <span className="absolute inset-x-0 top-0 h-1/2 bg-white/[0.04]" />
          <span className="absolute inset-x-0 top-1/2 h-px bg-black/60" />
        </span>
      ))}
    </div>
  );
}
