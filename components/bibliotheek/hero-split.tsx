import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Hero Split
 *
 * Een hero in twee delen: links een label, grote kop, uitleg, twee knoppen
 * en een rij cijfers; rechts je beeld of mockup met een zachte gloed en
 * een zwevend badge. Op telefoons staat het beeld onder de tekst. Puur CSS.
 */

export interface HeroSplitProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  badge?: string;
  title: React.ReactNode;
  text?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  stats?: { value: string; label: string }[];
  visual: React.ReactNode;
  /** Klein zwevend label op het beeld. */
  floating?: React.ReactNode;
}

export function HeroSplit({ badge, title, text, primary, secondary, stats = [], visual, floating, className, ...props }: HeroSplitProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-700 dark:border-white/10 dark:bg-white/5 dark:text-white/75">
              <span className="size-1.5 rounded-full bg-emerald-500" />
              {badge}
            </span>
          )}
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-950 md:text-6xl dark:text-white">{title}</h1>
          {text && <p className="mt-5 max-w-lg text-lg leading-relaxed text-neutral-600 dark:text-white/60">{text}</p>}
          {(primary || secondary) && (
            <div className="mt-8 flex flex-wrap gap-3">
              {primary && (
                <a href={primary.href} className="inline-flex h-12 items-center rounded-xl bg-neutral-950 px-6 text-sm font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-white/90">
                  {primary.label}
                </a>
              )}
              {secondary && (
                <a href={secondary.href} className="inline-flex h-12 items-center rounded-xl border border-neutral-200 px-6 text-sm font-semibold text-neutral-900 transition hover:bg-neutral-50 dark:border-white/15 dark:text-white dark:hover:bg-white/5">
                  {secondary.label}
                </a>
              )}
            </div>
          )}
          {stats.length > 0 && (
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-neutral-200 pt-6 dark:border-white/10">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-xs text-neutral-500 dark:text-white/45">{s.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
        <div className="relative">
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-tr from-indigo-500/20 via-fuchsia-500/10 to-amber-400/20 blur-2xl" />
          <div className="overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-2xl shadow-neutral-900/10 dark:border-white/10 dark:bg-neutral-900">{visual}</div>
          {floating && (
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-neutral-200 bg-white px-4 py-3 shadow-xl motion-safe:animate-hero-float dark:border-white/10 dark:bg-neutral-900">{floating}</div>
          )}
        </div>
      </div>
    </section>
  );
}
