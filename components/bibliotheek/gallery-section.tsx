import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Gallery Section
 *
 * Een portfolio in metselwerk: beelden van verschillende hoogtes in
 * kolommen, met bij hover een donkere vervaging en de titel en categorie
 * die omhoog schuiven. Met een kop en een link naar alles. Puur CSS.
 */

export interface GalleryItem {
  title: string;
  category?: string;
  href?: string;
  /** Beeld (url) of eigen inhoud. */
  src?: string;
  content?: React.ReactNode;
  /** Verhouding, bijvoorbeeld "4/5" of "1/1". */
  ratio?: string;
}

export interface GallerySectionProps extends React.HTMLAttributes<HTMLElement> {
  title?: string;
  allHref?: string;
  items: GalleryItem[];
}

export function GallerySection({ title = "Recent werk", allHref, items, className, ...props }: GallerySectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="flex items-end justify-between gap-6">
        <h2 className="text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
        {allHref && (
          <a href={allHref} className="shrink-0 text-sm font-medium text-neutral-700 underline-offset-4 hover:text-neutral-950 hover:underline dark:text-white/70 dark:hover:text-white">
            Alles bekijken
          </a>
        )}
      </div>
      <div className="mt-8 gap-4 sm:columns-2 lg:columns-3">
        {items.map((item) => (
          <a key={item.title} href={item.href ?? "#"} className="group relative mb-4 block break-inside-avoid overflow-hidden rounded-3xl" style={{ aspectRatio: item.ratio ?? "4/5" }}>
            <span className="block size-full transition-transform duration-700 ease-out group-hover:scale-105">
              {item.src ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.src} alt="" className="size-full object-cover" />
              ) : (
                item.content
              )}
            </span>
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="absolute inset-x-5 bottom-5 translate-y-2 transition-transform duration-500 group-hover:translate-y-0">
              {item.category && <span className="block text-xs font-medium uppercase tracking-wider text-white/70">{item.category}</span>}
              <span className="mt-1 block text-lg font-semibold tracking-tight text-white">{item.title}</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
