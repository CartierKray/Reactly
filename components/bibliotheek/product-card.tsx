"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Product Card
 *
 * Een webshopkaart die verkoopt: tweede beeld bij hover, label, beoordeling,
 * kleurkeuze en een knop die bevestigt met een vinkje. Werkt met foto's of,
 * zonder foto's, met kleurvlakken.
 */

export interface ProductCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  title: string;
  price: string;
  oldPrice?: string;
  /** Eerste en tweede beeld (url). */
  images?: [string, string?];
  badge?: string;
  rating?: number;
  reviews?: number;
  /** Kleuren om uit te kiezen (CSS-kleuren). */
  colors?: string[];
  onAdd?: (kleur?: string) => void;
}

export function ProductCard({ title, price, oldPrice, images, badge, rating = 5, reviews, colors = [], onAdd, className, ...props }: ProductCardProps) {
  const [kleur, setKleur] = React.useState(colors[0]);
  const [toegevoegd, setToegevoegd] = React.useState(false);
  const voegToe = () => {
    onAdd?.(kleur);
    setToegevoegd(true);
    window.setTimeout(() => setToegevoegd(false), 1600);
  };

  return (
    <div className={cn("group/prod w-full overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100 dark:bg-white/5">
        {images?.[0] ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={images[0]} alt="" className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover/prod:scale-105" />
            {images[1] && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={images[1]} alt="" className="absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-500 group-hover/prod:opacity-100" />
            )}
          </>
        ) : (
          <div className="absolute inset-0 transition-transform duration-700 group-hover/prod:scale-105" style={{ background: `radial-gradient(60% 60% at 50% 45%, ${kleur ?? "#6366f1"}, transparent), linear-gradient(160deg, #f5f5f5, #e5e5e5)` }} />
        )}
        {badge && <span className="absolute left-4 top-4 rounded-full bg-neutral-950 px-2.5 py-1 text-[11px] font-semibold text-white dark:bg-white dark:text-neutral-950">{badge}</span>}
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[15px] font-semibold text-neutral-950 dark:text-white">{title}</p>
          <p className="shrink-0 text-right">
            <span className="block text-[15px] font-semibold text-neutral-950 dark:text-white">{price}</span>
            {oldPrice && <span className="block text-xs text-neutral-400 line-through">{oldPrice}</span>}
          </p>
        </div>
        <p className="mt-1 flex items-center gap-1 text-xs text-neutral-500 dark:text-white/50">
          <span className="text-amber-500">{"★".repeat(Math.round(rating))}</span>
          {reviews !== undefined && <span>({reviews})</span>}
        </p>
        {colors.length > 0 && (
          <div className="mt-4 flex gap-2" role="radiogroup" aria-label="Kleur">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={kleur === c}
                aria-label={c}
                onClick={() => setKleur(c)}
                className={cn("size-6 rounded-full ring-offset-2 ring-offset-white transition-shadow dark:ring-offset-neutral-950", kleur === c ? "ring-2 ring-neutral-950 dark:ring-white" : "ring-1 ring-neutral-300 dark:ring-white/20")}
                style={{ background: c }}
              />
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={voegToe}
          className={cn(
            "mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors duration-300",
            toegevoegd ? "bg-emerald-500 text-white" : "bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200",
          )}
        >
          {toegevoegd ? (
            <>
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
                <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Toegevoegd
            </>
          ) : (
            "In winkelwagen"
          )}
        </button>
      </div>
    </div>
  );
}
