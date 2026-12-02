import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Testimonials Section
 *
 * Ervaringen in een rustig metselwerk van kaarten: één uitgelichte quote
 * groot en donker, de rest licht eromheen, met sterren, naam, functie en
 * bedrijf. Kolommen verdelen zich vanzelf. Puur CSS.
 */

export interface Testimonial {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  rating?: number;
  featured?: boolean;
}

export interface TestimonialsSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  items: Testimonial[];
}

const initialen = (naam: string) =>
  naam
    .split(" ")
    .filter(Boolean)
    .map((d) => d[0])
    .filter((l) => l === l.toUpperCase())
    .slice(0, 2)
    .join("");

function Sterren({ n }: { n: number }) {
  return (
    <span role="img" aria-label={`${n} van 5 sterren`} className="flex gap-0.5 text-amber-400">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={cn("size-4", i >= n && "opacity-25")} fill="currentColor" aria-hidden>
          <path d="M10 1.8l2.5 5.2 5.7.8-4.1 4 1 5.7L10 14.8l-5.1 2.7 1-5.7-4.1-4 5.7-.8z" />
        </svg>
      ))}
    </span>
  );
}

export function TestimonialsSection({ eyebrow = "Ervaringen", title = "Wat klanten over ons zeggen", items, className, ...props }: TestimonialsSectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">{eyebrow}</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
      </div>
      <div className="mt-12 gap-5 [column-fill:_balance] sm:columns-2 lg:columns-3">
        {items.map((t) => (
          <figure
            key={t.name + t.quote.slice(0, 12)}
            className={cn(
              "mb-5 break-inside-avoid rounded-3xl border p-6",
              t.featured ? "border-transparent bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "border-neutral-200 bg-white text-neutral-950 dark:border-white/10 dark:bg-neutral-950 dark:text-white",
            )}
          >
            <Sterren n={t.rating ?? 5} />
            <blockquote className={cn("mt-4 leading-relaxed", t.featured ? "text-lg font-medium tracking-tight" : "text-sm text-neutral-700 dark:text-white/75")}>“{t.quote}”</blockquote>
            <figcaption className="mt-5 flex items-center gap-3">
              <span className={cn("grid size-10 place-items-center rounded-full text-xs font-semibold", t.featured ? "bg-white/15 dark:bg-neutral-950/10" : "bg-neutral-100 text-neutral-700 dark:bg-white/10 dark:text-white/80")}>{initialen(t.name)}</span>
              <span className="text-sm">
                <span className="block font-semibold">{t.name}</span>
                {(t.role || t.company) && (
                  <span className={cn("block", t.featured ? "opacity-65" : "text-neutral-500 dark:text-white/50")}>
                    {t.role}
                    {t.role && t.company && ", "}
                    {t.company}
                  </span>
                )}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
