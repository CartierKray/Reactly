import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { categorieVan, type Onderdeel } from "@/lib/bibliotheek";
import { cn } from "@/lib/utils";

import { NieuwLabel, ToegangLabel } from "./Labels";
import { Miniatuur } from "./Miniatuur";
import { Podium } from "./Podium";

/**
 * components/site/bibliotheek/Kaart.tsx
 *
 * Een component in het overzicht: het live voorbeeld op een podium in de
 * eigen kleur, met naam, korte uitleg en gratis of All Access. Bij hover
 * komt de kaart omhoog, kleurt de rand mee en trekt er een glans overheen.
 * De hele kaart is klikbaar (de titel is de link).
 */
export function OnderdeelKaart({ onderdeel: o, className }: { onderdeel: Onderdeel; className?: string }) {
  return (
    <article
      style={{ ["--tone" as string]: o.toon }}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface p-2 shadow-card",
        "transition-[transform,box-shadow,border-color] duration-500 ease-premium",
        "hover:-translate-y-1 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_30px_70px_-34px_rgb(var(--tone)/0.65)]",
        "has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-[rgb(var(--tone))] has-[a:focus-visible]:ring-offset-2 has-[a:focus-visible]:ring-offset-page",
        className,
      )}
    >
      <Podium toon={o.toon} className="aspect-[16/10] rounded-[1.15rem] border border-line">
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-premium group-hover:scale-[1.035]">
          <Miniatuur slug={o.slug} />
        </div>
        {o.nieuw && <NieuwLabel className="absolute left-3 top-3 z-10 bg-surface/80 backdrop-blur" />}
        {/* Glans die bij hover over het voorbeeld trekt. */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 -translate-x-full bg-[linear-gradient(105deg,transparent_35%,rgb(255_255_255/0.22)_50%,transparent_65%)] transition-transform duration-[1100ms] ease-premium group-hover:translate-x-full dark:bg-[linear-gradient(105deg,transparent_35%,rgb(255_255_255/0.07)_50%,transparent_65%)]"
        />
        <span className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-page opacity-0 shadow-[0_10px_24px_-10px_rgb(0_0_0/0.6)] transition-[opacity,transform] duration-500 ease-premium group-hover:translate-y-0 group-hover:opacity-100">
          Bekijk
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </span>
      </Podium>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
            <Link href={`/componenten/${o.slug}`} className="outline-none after:absolute after:inset-0 after:z-20 after:rounded-[inherit]">
              {o.titel}
            </Link>
          </h3>
          <ToegangLabel toegang={o.toegang} className="mt-0.5" />
        </div>
        <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-ink-muted">{o.kort}</p>
        <p className="mt-auto flex items-center gap-2 pt-4 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-subtle">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))] shadow-[0_0_10px_rgb(var(--tone)/0.8)]" />
          {categorieVan(o.categorie).titel}
        </p>
      </div>
    </article>
  );
}
