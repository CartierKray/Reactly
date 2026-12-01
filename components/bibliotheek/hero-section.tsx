import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Hero Section
 *
 * Een complete hero: label, kop met een woord in kleur, uitleg, twee knoppen,
 * social proof en rechts een productvenster van pure CSS (geen afbeelding
 * nodig). Licht en donker, ook als servercomponent.
 */

export interface HeroSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  badge?: string;
  title: string;
  /** Het woord of stuk in kleur, achter de titel. */
  highlight?: string;
  subtitle?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Kleine regel onder de knoppen, bijvoorbeeld een beoordeling. */
  proof?: string;
  color?: string;
}

export function HeroSection({ badge, title, highlight, subtitle, primary, secondary, proof, color = "#6366f1", className, ...props }: HeroSectionProps) {
  return (
    <section className={cn("relative isolate overflow-hidden bg-white px-6 py-16 dark:bg-neutral-950", className)} {...props}>
      <div aria-hidden className="absolute -left-32 -top-40 -z-10 size-[520px] rounded-full opacity-30 blur-3xl" style={{ background: color }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_70%)] dark:bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          {badge && (
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-900/10 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur dark:border-white/15 dark:bg-white/5 dark:text-white/80">
              <span className="size-1.5 rounded-full" style={{ background: color }} />
              {badge}
            </span>
          )}
          <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl dark:text-white">
            {title}{" "}
            {highlight && (
              <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(120deg, ${color}, #ec4899)` }}>
                {highlight}
              </span>
            )}
          </h1>
          {subtitle && <p className="mt-5 max-w-lg text-base leading-relaxed text-neutral-600 dark:text-white/65">{subtitle}</p>}
          <div className="mt-8 flex flex-wrap gap-3">
            {primary && (
              <a href={primary.href} className="inline-flex h-12 items-center rounded-full px-6 text-sm font-semibold text-white shadow-[0_12px_30px_-10px_var(--hero)]" style={{ background: color, ["--hero" as string]: color }}>
                {primary.label}
              </a>
            )}
            {secondary && (
              <a href={secondary.href} className="inline-flex h-12 items-center rounded-full border border-neutral-900/15 px-6 text-sm font-semibold text-neutral-900 dark:border-white/15 dark:text-white">
                {secondary.label}
              </a>
            )}
          </div>
          {proof && <p className="mt-6 text-sm text-neutral-500 dark:text-white/50">{proof}</p>}
        </div>
        <div aria-hidden className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] opacity-40 blur-2xl" style={{ background: `linear-gradient(135deg, ${color}, #ec4899)` }} />
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl dark:border-white/10 dark:bg-neutral-900">
            <div className="flex items-center gap-1.5 border-b border-neutral-200 px-4 py-3 dark:border-white/10">
              <span className="size-2.5 rounded-full bg-red-400" />
              <span className="size-2.5 rounded-full bg-amber-400" />
              <span className="size-2.5 rounded-full bg-emerald-400" />
              <span className="ml-3 h-5 flex-1 rounded-md bg-neutral-100 dark:bg-white/5" />
            </div>
            <div className="grid grid-cols-3 gap-3 p-4">
              <div className="col-span-3 h-24 rounded-xl" style={{ background: `linear-gradient(120deg, ${color}33, transparent)` }} />
              {[64, 82, 48].map((h, i) => (
                <div key={i} className="rounded-xl border border-neutral-200 p-3 dark:border-white/10">
                  <div className="h-2 w-10 rounded bg-neutral-200 dark:bg-white/10" />
                  <div className="mt-3 flex h-16 items-end gap-1">
                    {[40, 70, 55, h, 90].map((b, j) => (
                      <span key={j} className="flex-1 rounded-sm" style={{ height: `${b}%`, background: j === 4 ? color : `${color}40` }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
