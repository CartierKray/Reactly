import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Quote Card
 *
 * Eén sterke uitspraak, groot gezet: een gekleurd aanhalingsteken, de quote
 * in een rustige kop en daaronder wie het zei. Voor tussen twee secties of
 * naast een case. Puur CSS.
 */

export interface QuoteCardProps extends React.HTMLAttributes<HTMLElement> {
  quote: string;
  name: string;
  role?: string;
  color?: string;
}

export function QuoteCard({ quote, name, role, color = "#6366f1", className, ...props }: QuoteCardProps) {
  return (
    <figure className={cn("relative w-full max-w-2xl overflow-hidden rounded-[2rem] border border-neutral-200 bg-white p-8 md:p-10 dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div aria-hidden className="absolute -right-16 -top-16 size-56 rounded-full opacity-15 blur-3xl" style={{ background: color }} />
      <svg viewBox="0 0 48 36" aria-hidden className="h-9 w-12" fill={color}>
        <path d="M0 36V22C0 9.4 6.6 2 19 0l2 5.4C13.8 7.4 10.6 11.4 10.2 18H19v18zm27 0V22C27 9.4 33.6 2 46 0l2 5.4c-7.2 2-10.4 6-10.8 12.6H46v18z" />
      </svg>
      <blockquote className="relative mt-6 text-2xl font-medium leading-snug tracking-tight text-neutral-950 md:text-3xl dark:text-white">{quote}</blockquote>
      <figcaption className="mt-8 flex items-center gap-3">
        <span className="h-px w-8" style={{ background: color }} />
        <span className="text-sm">
          <span className="font-semibold text-neutral-950 dark:text-white">{name}</span>
          {role && <span className="text-neutral-500 dark:text-white/50"> · {role}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
