import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Logo Cloud
 *
 * "Vertrouwd door…": een raster van logo's die rustig grijs staan en bij
 * hover in kleur oplichten. Werkt met afbeeldingen of tekst-woordmerken.
 * Puur CSS.
 */

export interface LogoCloudItem {
  name: string;
  /** Afbeelding (url); zonder afbeelding de naam als woordmerk. */
  src?: string;
}

export interface LogoCloudProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  logos: LogoCloudItem[];
}

export function LogoCloud({ title = "Vertrouwd door groeiende merken", logos, className, ...props }: LogoCloudProps) {
  return (
    <section className={cn("px-6 py-12", className)} {...props}>
      <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500 dark:text-white/45">{title}</p>
      <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-2 divide-x divide-y divide-neutral-200 overflow-hidden rounded-3xl border border-neutral-200 sm:grid-cols-3 lg:grid-cols-4 dark:divide-white/10 dark:border-white/10">
        {logos.map((l) => (
          <li key={l.name} className="group/logo grid h-24 place-items-center bg-white px-6 transition-colors duration-300 hover:bg-neutral-50 dark:bg-neutral-950 dark:hover:bg-white/[0.03]">
            {l.src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={l.src} alt={l.name} className="max-h-8 w-auto opacity-50 grayscale transition-all duration-300 group-hover/logo:opacity-100 group-hover/logo:grayscale-0" />
            ) : (
              <span className="text-lg font-semibold tracking-tight text-neutral-400 transition-colors duration-300 group-hover/logo:text-neutral-950 dark:text-white/35 dark:group-hover/logo:text-white">{l.name}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
