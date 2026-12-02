import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Breadcrumbs
 *
 * Een kruimelpad met een huisje, nette scheidingstekens en de huidige
 * pagina gemarkeerd. Bij een lang pad klappen de middelste stappen in tot
 * "…", dat openklikt tot een menuutje. Werkt zonder JavaScript.
 */

export interface Kruimel {
  label: string;
  href?: string;
}

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> {
  items: Kruimel[];
  /** Maximaal aantal zichtbare stappen; de rest klapt in. */
  max?: number;
  /** Toon een huisje bij de eerste stap. */
  home?: boolean;
}

const Scheiding = () => (
  <li aria-hidden className="text-neutral-300 dark:text-white/20">
    <svg viewBox="0 0 16 16" className="size-3.5">
      <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </li>
);

const link = "rounded-md px-1.5 py-1 text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900 dark:text-white/50 dark:hover:bg-white/10 dark:hover:text-white";

export function Breadcrumbs({ items, max = 4, home = true, className, ...props }: BreadcrumbsProps) {
  const inklap = items.length > max && max >= 3;
  const begin = inklap ? items.slice(0, 1) : items;
  const verborgen = inklap ? items.slice(1, items.length - (max - 2)) : [];
  const eind = inklap ? items.slice(items.length - (max - 2)) : [];

  const stap = (k: Kruimel, i: number, laatste: boolean) => (
    <li key={`${k.label}-${i}`} className="flex items-center">
      {laatste ? (
        <span aria-current="page" className="px-1.5 py-1 font-medium text-neutral-950 dark:text-white">
          {k.label}
        </span>
      ) : (
        <a href={k.href ?? "#"} className={cn(link, "inline-flex items-center gap-1.5")}>
          {home && i === 0 && (
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
              <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" />
            </svg>
          )}
          {k.label}
        </a>
      )}
    </li>
  );

  return (
    <nav aria-label="Kruimelpad" className={className} {...props}>
      <ol className="flex flex-wrap items-center gap-0.5 text-sm">
        {begin.map((k, i) => (
          <React.Fragment key={`b-${i}`}>
            {i > 0 && <Scheiding />}
            {stap(k, i, !inklap && i === begin.length - 1)}
          </React.Fragment>
        ))}
        {inklap && (
          <>
            <Scheiding />
            <li className="relative">
              <details className="group">
                <summary aria-label="Toon verborgen stappen" className={cn(link, "grid h-7 w-8 cursor-pointer list-none place-items-center [&::-webkit-details-marker]:hidden")}>
                  …
                </summary>
                <div className="absolute left-0 top-full z-20 mt-1.5 min-w-44 rounded-xl border border-neutral-200 bg-white p-1 shadow-xl shadow-neutral-900/10 dark:border-white/10 dark:bg-neutral-900">
                  {verborgen.map((k) => (
                    <a key={k.label} href={k.href ?? "#"} className="block rounded-lg px-2.5 py-1.5 text-sm text-neutral-700 hover:bg-neutral-100 dark:text-white/75 dark:hover:bg-white/10">
                      {k.label}
                    </a>
                  ))}
                </div>
              </details>
            </li>
            {eind.map((k, i) => (
              <React.Fragment key={`e-${i}`}>
                <Scheiding />
                {stap(k, items.length - eind.length + i, i === eind.length - 1)}
              </React.Fragment>
            ))}
          </>
        )}
      </ol>
    </nav>
  );
}
