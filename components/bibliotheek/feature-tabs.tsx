"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Feature Tabs
 *
 * Een kenmerkensectie: links een rij kenmerken als knoppen met icoon en
 * uitleg, rechts het beeld bij het gekozen kenmerk. Met autoplay schuift
 * het vanzelf door en loopt er een balkje vol bij het actieve kenmerk.
 */

export interface Kenmerk {
  title: string;
  text: string;
  icon?: React.ReactNode;
  visual: React.ReactNode;
}

export interface FeatureTabsProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  features: Kenmerk[];
  /** Automatisch doorschuiven in ms (0 = uit). */
  autoplay?: number;
}

export function FeatureTabs({ eyebrow = "Zo werkt het", title = "Alles wat je nodig hebt, op één plek", features, autoplay = 6000, className, ...props }: FeatureTabsProps) {
  const [actief, setActief] = React.useState(0);
  const [pauze, setPauze] = React.useState(false);
  const rust = React.useRef(false);

  React.useEffect(() => {
    rust.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  React.useEffect(() => {
    if (!autoplay || pauze || rust.current) return;
    const t = window.setTimeout(() => setActief((a) => (a + 1) % features.length), autoplay);
    return () => window.clearTimeout(t);
  }, [actief, autoplay, pauze, features.length]);

  return (
    <section className={cn("w-full", className)} onPointerEnter={() => setPauze(true)} onPointerLeave={() => setPauze(false)} {...props}>
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
      </div>
      <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div role="tablist" aria-orientation="vertical" className="grid gap-2">
          {features.map((f, i) => {
            const aan = i === actief;
            return (
              <button
                key={f.title}
                type="button"
                role="tab"
                aria-selected={aan}
                onClick={() => setActief(i)}
                className={cn("relative overflow-hidden rounded-2xl border p-4 text-left transition", aan ? "border-neutral-200 bg-white shadow-sm dark:border-white/10 dark:bg-neutral-900" : "border-transparent hover:bg-neutral-50 dark:hover:bg-white/[0.03]")}
              >
                <span className="flex items-start gap-3">
                  {f.icon && (
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl transition [&_svg]:size-[18px]", aan ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "bg-neutral-100 text-neutral-500 dark:bg-white/10 dark:text-white/55")}>
                      {f.icon}
                    </span>
                  )}
                  <span>
                    <span className={cn("block font-semibold", aan ? "text-neutral-950 dark:text-white" : "text-neutral-600 dark:text-white/60")}>{f.title}</span>
                    <span className={cn("grid transition-[grid-template-rows] duration-500", aan ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <span className="overflow-hidden text-sm leading-relaxed text-neutral-600 dark:text-white/60">{f.text}</span>
                    </span>
                  </span>
                </span>
                {aan && autoplay > 0 && (
                  <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-neutral-100 dark:bg-white/10">
                    <span
                      key={actief}
                      className="block h-full origin-left bg-neutral-950 motion-safe:animate-feature-progress dark:bg-white"
                      style={{ animationDuration: `${autoplay}ms`, animationPlayState: pauze ? "paused" : "running" }}
                    />
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-white/10 dark:bg-white/[0.03]">
          {features.map((f, i) => (
            <div key={f.title} role="tabpanel" aria-hidden={i !== actief} className={cn("absolute inset-0 transition-[opacity,transform] duration-700", i === actief ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")}>
              {f.visual}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
