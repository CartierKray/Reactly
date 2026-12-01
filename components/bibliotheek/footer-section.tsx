import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Footer Section
 *
 * Een complete footer: merk en korte zin, kolommen met links, contact en een
 * onderbalk met copyright en juridische links. Rustig en compleet, ook als
 * servercomponent.
 */

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterSectionProps extends React.HTMLAttributes<HTMLElement> {
  brand: React.ReactNode;
  tagline?: string;
  columns: FooterColumn[];
  legal?: { label: string; href: string }[];
  copyright?: string;
}

export function FooterSection({ brand, tagline, columns, legal = [], copyright, className, ...props }: FooterSectionProps) {
  return (
    <footer className={cn("bg-neutral-950 px-6 pb-8 pt-14 text-white", className)} {...props}>
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.2fr_repeat(3,1fr)]">
        <div>
          <div className="text-xl font-bold italic">{brand}</div>
          {tagline && <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/55">{tagline}</p>}
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">{c.title}</p>
            <ul className="mt-4 space-y-2.5">
              {c.links.map((l) => (
                <li key={l.href + l.label}>
                  <a href={l.href} className="text-sm text-white/55 transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:items-center">
        <p>{copyright ?? `© ${new Date().getFullYear()}`}</p>
        <ul className="flex flex-wrap gap-5">
          {legal.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-white">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
