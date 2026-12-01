"use client";

/**
 * components/account/RecentBekeken.tsx
 *
 * "Verder waar je was": de componenten die je in deze browser het laatst
 * bekeek (zie components/site/bibliotheek/Bekeken.tsx).
 */

import * as React from "react";
import Link from "next/link";
import { History } from "lucide-react";

import { leesBekeken } from "@/components/site/bibliotheek/Bekeken";

import type { SlimOnderdeel } from "./Onderdelen";

export default function RecentBekeken({ onderdelen }: { onderdelen: SlimOnderdeel[] }) {
  const [slugs, setSlugs] = React.useState<string[] | null>(null);
  React.useEffect(() => setSlugs(leesBekeken()), []);

  const lijst = (slugs ?? []).map((s) => onderdelen.find((o) => o.slug === s)).filter(Boolean).slice(0, 6) as SlimOnderdeel[];
  if (slugs === null) return <div className="h-[88px] animate-pulse rounded-2xl border border-line bg-surface-sunken/60" />;
  if (!lijst.length) {
    return (
      <p className="flex items-center gap-2.5 rounded-2xl border border-dashed border-line px-4 py-5 text-[12.5px] text-ink-muted">
        <History className="h-4 w-4 shrink-0" aria-hidden />
        Componenten die je bekijkt, verschijnen hier zodat je snel verder kunt.
      </p>
    );
  }
  return (
    <ul className="flex flex-wrap gap-2">
      {lijst.map((o) => (
        <li key={o.slug}>
          <Link
            href={`/componenten/${o.slug}`}
            style={{ ["--tone" as string]: o.toon }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[12.5px] font-medium text-ink transition-colors duration-300 hover:border-[rgb(var(--tone)/0.5)]"
          >
            <span className="h-2 w-2 rounded-full bg-[rgb(var(--tone))] shadow-[0_0_8px_rgb(var(--tone)/0.8)]" />
            {o.titel}
          </Link>
        </li>
      ))}
    </ul>
  );
}
