import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Review Card
 *
 * Een review zoals op een reviewplatform: vijf sterren in vakjes, een kop,
 * de tekst, naam en datum. Geen foto's of handles; zakelijk en rustig.
 * Kies de kleur van de vakjes. Puur CSS.
 */

export interface ReviewCardProps extends React.HTMLAttributes<HTMLElement> {
  rating?: number;
  title: string;
  text: string;
  name: string;
  date?: string;
  /** Kleur van de sterrenvakjes. */
  color?: string;
}

export function ReviewCard({ rating = 5, title, text, name, date, color = "#00b67a", className, ...props }: ReviewCardProps) {
  return (
    <figure className={cn("w-full max-w-sm rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <span role="img" aria-label={`${rating} van 5 sterren`} className="flex gap-[3px]">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className="grid size-5 place-items-center" style={{ background: i < rating ? color : "rgb(212 212 212 / 0.6)" }}>
            <svg viewBox="0 0 24 24" className="size-3.5 fill-white" aria-hidden>
              <path d="M12 2.5l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.7l7.1-.6z" />
            </svg>
          </span>
        ))}
      </span>
      <blockquote className="mt-4">
        <p className="font-semibold leading-snug tracking-tight text-neutral-950 dark:text-white">{title}</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{text}</p>
      </blockquote>
      <figcaption className="mt-5 flex items-center justify-between border-t border-neutral-100 pt-4 text-sm dark:border-white/[0.06]">
        <span className="font-semibold text-neutral-950 dark:text-white">{name}</span>
        {date && <span className="text-xs text-neutral-500 dark:text-white/45">{date}</span>}
      </figcaption>
    </figure>
  );
}
