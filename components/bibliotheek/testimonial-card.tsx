import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Testimonial Card
 *
 * Een zakelijke reviewkaart: sterren, citaat, naam, functie en bedrijf. Met
 * initialen in plaats van een foto, of je eigen afbeelding. Ook als
 * servercomponent.
 */

export interface TestimonialCardProps extends React.HTMLAttributes<HTMLElement> {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  /** Aantal sterren (1-5). */
  rating?: number;
  /** Foto (url); zonder foto initialen. */
  image?: string;
  /** Kleur van de sterren. */
  starColor?: string;
}

export function TestimonialCard({ quote, name, role, company, rating = 5, image, starColor = "#f59e0b", className, ...props }: TestimonialCardProps) {
  const initialen = name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <figure className={cn("flex flex-col rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div className="flex gap-1" role="img" aria-label={`${rating} van 5 sterren`}>
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} viewBox="0 0 20 20" className="size-4" aria-hidden>
            <path d="M10 1.8l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L10 14.1 5 17l1.2-5.6L2 7.6l5.6-.6z" fill={i < rating ? starColor : "currentColor"} className={i < rating ? "" : "text-neutral-200 dark:text-white/15"} />
          </svg>
        ))}
      </div>
      <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-neutral-800 dark:text-white/85">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-neutral-200 pt-5 dark:border-white/10">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt="" className="size-10 rounded-full object-cover" />
        ) : (
          <span className="grid size-10 place-items-center rounded-full bg-neutral-100 text-sm font-semibold text-neutral-700 dark:bg-white/10 dark:text-white/80">{initialen}</span>
        )}
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-neutral-950 dark:text-white">{name}</span>
          {(role || company) && <span className="block truncate text-xs text-neutral-500 dark:text-white/50">{[role, company].filter(Boolean).join(", ")}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
