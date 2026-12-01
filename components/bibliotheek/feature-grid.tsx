import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Feature Grid
 *
 * Een sectie met kop en een raster van kenmerken: icoon, titel en tekst,
 * met de eerste groot uitgelicht. Rustig en overzichtelijk, ook als
 * servercomponent.
 */

export interface FeatureGridItem {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

export interface FeatureGridProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  features: FeatureGridItem[];
  color?: string;
}

export function FeatureGrid({ eyebrow, title, subtitle, features, color = "#6366f1", className, ...props }: FeatureGridProps) {
  return (
    <section className={cn("px-6 py-16", className)} {...props}>
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color }}>
              {eyebrow}
            </p>
          )}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
          {subtitle && <p className="mt-4 text-base leading-relaxed text-neutral-600 dark:text-white/60">{subtitle}</p>}
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={cn(
                "group/fg relative overflow-hidden rounded-3xl border border-neutral-200 bg-white p-7 transition-[border-color,box-shadow] duration-500 hover:shadow-[0_30px_60px_-40px_rgba(0,0,0,0.4)] dark:border-white/10 dark:bg-neutral-950",
                i === 0 && "sm:col-span-2 lg:row-span-2",
              )}
            >
              {i === 0 && <div aria-hidden className="absolute -right-16 -top-16 size-64 rounded-full opacity-20 blur-3xl" style={{ background: color }} />}
              {f.icon && (
                <span className="relative grid size-11 place-items-center rounded-2xl text-white [&>svg]:size-5" style={{ background: color }}>
                  {f.icon}
                </span>
              )}
              <p className={cn("relative mt-5 font-semibold tracking-tight text-neutral-950 dark:text-white", i === 0 ? "text-2xl" : "text-lg")}>{f.title}</p>
              <p className={cn("relative mt-2 leading-relaxed text-neutral-600 dark:text-white/60", i === 0 ? "max-w-md text-base" : "text-sm")}>{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
