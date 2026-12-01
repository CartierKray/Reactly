import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * CTA Section
 *
 * De afsluiter van je pagina: een diep vlak met een gloed van kleur, raster,
 * een stevige kop en twee knoppen. Werkt in licht en donker, ook als
 * servercomponent.
 */

export interface CtaSectionProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string;
  subtitle?: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  color?: string;
}

export function CtaSection({ title, subtitle, primary, secondary, color = "#6366f1", className, ...props }: CtaSectionProps) {
  return (
    <section className={cn("relative isolate overflow-hidden rounded-[2rem] bg-neutral-950 px-6 py-16 text-center text-white md:px-12", className)} {...props}>
      <div aria-hidden className="absolute left-1/2 top-0 -z-10 h-72 w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl" style={{ background: color }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.06)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/65">{subtitle}</p>}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={primary.href} className="inline-flex h-12 items-center rounded-full bg-white px-6 text-sm font-semibold text-neutral-950 transition-transform hover:-translate-y-0.5">
          {primary.label}
        </a>
        {secondary && (
          <a href={secondary.href} className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/10">
            {secondary.label}
          </a>
        )}
      </div>
    </section>
  );
}
