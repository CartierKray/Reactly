"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Ken Burns
 *
 * Een diavoorstelling zoals in een documentaire: elk beeld zoomt en schuift
 * heel langzaam, en vloeit dan over in het volgende. Met afbeeldingen (url)
 * of eigen elementen; pauzeert bij hover en staat stil bij "beweging
 * verminderen".
 */

export interface KenBurnsProps extends React.HTMLAttributes<HTMLDivElement> {
  slides: React.ReactNode[];
  /** Tijd per beeld in ms. */
  interval?: number;
}

const RICHTINGEN = ["50% 50%", "20% 30%", "80% 70%", "30% 80%", "70% 20%"];

export function KenBurns({ slides, interval = 6000, className, children, ...props }: KenBurnsProps) {
  const [actief, setActief] = React.useState(0);
  const [pauze, setPauze] = React.useState(false);
  // Per beeld een teller: bij elke beurt begint de zoom opnieuw, en een beeld
  // dat uitfadet houdt zijn zoom vast in plaats van terug te springen.
  const [rondes, setRondes] = React.useState<number[]>(() => slides.map((_, i) => (i === 0 ? 1 : 0)));
  const ga = React.useCallback((i: number) => {
    setActief(i);
    setRondes((r) => r.map((n, k) => (k === i ? n + 1 : n)));
  }, []);

  React.useEffect(() => {
    if (pauze || slides.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => ga((actief + 1) % slides.length), interval);
    return () => window.clearTimeout(t);
  }, [actief, pauze, interval, slides.length, ga]);

  return (
    <div className={cn("relative isolate overflow-hidden", className)} onPointerEnter={() => setPauze(true)} onPointerLeave={() => setPauze(false)} {...props}>
      {slides.map((s, i) => {
        const aan = i === actief;
        return (
          <div key={i} aria-hidden={!aan} className={cn("absolute inset-0 -z-10 transition-opacity duration-[1600ms] ease-in-out", aan ? "opacity-100" : "opacity-0")}>
            <div
              key={`${i}-${rondes[i] ?? 0}`}
              className={cn("size-full", (rondes[i] ?? 0) > 0 && "motion-safe:animate-ken-burns")}
              style={{ transformOrigin: RICHTINGEN[i % RICHTINGEN.length], animationDuration: `${interval + 1600}ms`, animationPlayState: pauze ? "paused" : "running" }}
            >
              {typeof s === "string" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s} alt="" className="size-full object-cover" />
              ) : (
                s
              )}
            </div>
          </div>
        );
      })}
      {children}
      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5">
          {slides.map((_, i) => (
            <button key={i} type="button" aria-label={`Beeld ${i + 1}`} onClick={() => i !== actief && ga(i)} className={cn("h-1.5 rounded-full bg-white transition-all duration-300", i === actief ? "w-6" : "w-1.5 opacity-50 hover:opacity-80")} />
          ))}
        </div>
      )}
    </div>
  );
}
