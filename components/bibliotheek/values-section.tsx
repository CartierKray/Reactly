import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Values Section
 *
 * De kernwaarden van een bedrijf: een kop met intro en daaronder genummerde
 * blokken met icoon, titel en uitleg. Bij hover licht het nummer op in de
 * eigen kleur van het blok. Voor een over-ons-pagina. Puur CSS.
 */

export interface Waarde {
  title: string;
  text: string;
  icon?: React.ReactNode;
  color?: string;
}

export interface ValuesSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  intro?: string;
  values: Waarde[];
}

export function ValuesSection({ eyebrow = "Waar we voor staan", title = "Onze kernwaarden", intro, values, className, ...props }: ValuesSectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
        {intro && <p className="mt-4 leading-relaxed text-neutral-600 dark:text-white/60">{intro}</p>}
      </div>
      <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v, i) => {
          const kleur = v.color ?? "#6366f1";
          return (
            <li key={v.title} className="group relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-neutral-900/[0.06] dark:border-white/10 dark:bg-neutral-950">
              <span aria-hidden className="absolute -right-2 -top-6 text-8xl font-bold tracking-tighter text-neutral-100 transition-colors duration-500 dark:text-white/[0.04]" style={{ ["--kleur" as string]: kleur }}>
                <span className="transition-colors duration-500 group-hover:text-[color:var(--kleur)] group-hover:opacity-20">{String(i + 1).padStart(2, "0")}</span>
              </span>
              {v.icon && (
                <span className="relative grid size-11 place-items-center rounded-2xl text-white [&_svg]:size-5" style={{ background: kleur }}>
                  {v.icon}
                </span>
              )}
              <h3 className="relative mt-5 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{v.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{v.text}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
