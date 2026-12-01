/**
 * components/account/Onderdelen.tsx
 *
 * Kleine bouwstenen voor het ledendashboard: een compacte componentkaart
 * (kleur van het component, categorie-icoon, titel en korte zin), een
 * stat-tegel en de slanke lijst die naar de browser gaat.
 */

import Link from "next/link";
import { AppWindow, ArrowUpRight, Layers, LayoutTemplate, MousePointerClick, SquareStack, TextCursorInput, Type, Waves, type LucideIcon } from "lucide-react";

import type { CategorieSlug, Onderdeel } from "@/lib/bibliotheek";
import { cn } from "@/lib/utils";

export const CATEGORIE_ICOON: Record<CategorieSlug, LucideIcon> = {
  achtergronden: Layers,
  kaarten: SquareStack,
  tekst: Type,
  knoppen: MousePointerClick,
  beweging: Waves,
  interface: AppWindow,
  formulieren: TextCursorInput,
  secties: LayoutTemplate,
};

/** Wat de browser van een component nodig heeft (zonder props-tabellen). */
export type SlimOnderdeel = Pick<Onderdeel, "slug" | "titel" | "kort" | "categorie" | "toegang" | "toon" | "nieuw" | "trefwoorden">;

export const slim = (o: Onderdeel): SlimOnderdeel => ({
  slug: o.slug,
  titel: o.titel,
  kort: o.kort,
  categorie: o.categorie,
  toegang: o.toegang,
  toon: o.toon,
  nieuw: o.nieuw,
  trefwoorden: o.trefwoorden,
});

export function OnderdeelTegel({ o, className }: { o: SlimOnderdeel; className?: string }) {
  const Icoon = CATEGORIE_ICOON[o.categorie];
  return (
    <Link
      href={`/componenten/${o.slug}`}
      style={{ ["--tone" as string]: o.toon }}
      className={cn(
        "group relative flex items-start gap-3.5 overflow-hidden rounded-2xl border border-line bg-surface p-4 transition-[border-color,box-shadow,transform] duration-500 ease-premium hover:-translate-y-0.5 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_24px_50px_-34px_rgb(var(--tone)/0.8)]",
        className,
      )}
    >
      <span aria-hidden className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[radial-gradient(closest-side,rgb(var(--tone)/0.16),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgb(var(--tone)/0.25)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.2),rgb(var(--tone)/0.05))] text-[rgb(var(--tone))]">
        <Icoon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-[13.5px] font-semibold text-ink">{o.titel}</span>
          {o.nieuw && <span className="rounded-full bg-emerald-500/12 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">Nieuw</span>}
        </span>
        <span className="mt-1 line-clamp-2 block text-[12px] leading-relaxed text-ink-muted">{o.kort}</span>
      </span>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-subtle transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
    </Link>
  );
}

export function StatTegel({ label, waarde, noot, icon: Icon, toon }: { label: string; waarde: string; noot?: string; icon: LucideIcon; toon: string }) {
  return (
    <div style={{ ["--tone" as string]: toon }} className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4">
      <span aria-hidden className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(closest-side,rgb(var(--tone)/0.14),transparent)]" />
      <span className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">{label}</span>
        <Icon className="h-4 w-4 text-[rgb(var(--tone))]" strokeWidth={1.9} aria-hidden />
      </span>
      <span className="mt-2.5 block text-[1.5rem] font-semibold leading-none tracking-[-0.03em] text-ink">{waarde}</span>
      {noot && <span className="mt-1.5 block text-[11.5px] text-ink-muted">{noot}</span>}
    </div>
  );
}

export function KopBlok({ titel, tekst, actie }: { titel: string; tekst?: string; actie?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">{titel}</h2>
        {tekst && <p className="mt-1 text-[12.5px] text-ink-muted">{tekst}</p>}
      </div>
      {actie}
    </div>
  );
}
