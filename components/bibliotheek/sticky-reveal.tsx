"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Sticky Reveal
 *
 * Links lees je de stappen onder elkaar, rechts blijft een paneel staan dat
 * steeds het beeld bij de actieve stap toont, met een zachte overgang. De
 * actieve stap licht op. Werkt in de pagina en in een scrollvak; op
 * telefoons staat het beeld bij elke stap.
 */

export interface RevealStap {
  title: string;
  text: string;
  visual: React.ReactNode;
}

export interface StickyRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: RevealStap[];
}

function scrollOuder(el: HTMLElement) {
  let p = el.parentElement;
  while (p && p !== document.body) {
    const o = getComputedStyle(p).overflowY;
    if (o === "auto" || o === "scroll") return p;
    p = p.parentElement;
  }
  return null;
}

export function StickyReveal({ steps, className, ...props }: StickyRevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [actief, setActief] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const blokken = Array.from(el.querySelectorAll<HTMLElement>("[data-stap]"));
    const io = new IntersectionObserver(
      (items) => {
        for (const e of items) if (e.isIntersecting) setActief(Number((e.target as HTMLElement).dataset.stap));
      },
      { root: scrollOuder(el), rootMargin: "-45% 0px -45% 0px" },
    );
    blokken.forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, [steps.length]);

  return (
    <div ref={ref} className={cn("grid gap-10 md:grid-cols-2", className)} {...props}>
      <div>
        {steps.map((s, i) => (
          <div key={s.title} data-stap={i} className="py-16 first:pt-6 last:pb-40">
            <div className="mb-5 overflow-hidden rounded-3xl md:hidden">{s.visual}</div>
            <p className={cn("text-sm font-semibold transition-colors duration-500", i === actief ? "text-indigo-500" : "text-neutral-400 dark:text-white/35")}>0{i + 1}</p>
            <h3 className={cn("mt-2 text-2xl font-semibold tracking-tight transition-colors duration-500", i === actief ? "text-neutral-950 dark:text-white" : "text-neutral-400 dark:text-white/35")}>{s.title}</h3>
            <p className={cn("mt-3 leading-relaxed transition-colors duration-500", i === actief ? "text-neutral-600 dark:text-white/65" : "text-neutral-400 dark:text-white/30")}>{s.text}</p>
          </div>
        ))}
      </div>
      <div className="hidden md:block">
        <div className="sticky top-6 aspect-[4/3] overflow-hidden rounded-3xl">
          {steps.map((s, i) => (
            <div key={s.title} aria-hidden={i !== actief} className={cn("absolute inset-0 transition-[opacity,transform] duration-700 ease-out", i === actief ? "scale-100 opacity-100" : "scale-[1.03] opacity-0")}>
              {s.visual}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
