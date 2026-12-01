"use client";

/**
 * components/site/bibliotheek/Bekeken.tsx
 *
 * Onthoudt in deze browser welke componenten je bekeek (de laatste twaalf),
 * voor "Verder waar je was" in het ledendashboard. Rendert niets.
 */

import * as React from "react";

export const BEKEKEN_SLEUTEL = "reactly-bekeken";

export function leesBekeken(): string[] {
  try {
    const ruw = JSON.parse(localStorage.getItem(BEKEKEN_SLEUTEL) ?? "[]");
    return Array.isArray(ruw) ? ruw.filter((s): s is string => typeof s === "string") : [];
  } catch {
    return [];
  }
}

export default function Bekeken({ slug }: { slug: string }) {
  React.useEffect(() => {
    try {
      const lijst = [slug, ...leesBekeken().filter((s) => s !== slug)].slice(0, 12);
      localStorage.setItem(BEKEKEN_SLEUTEL, JSON.stringify(lijst));
    } catch {
      /* privévenster of geblokkeerde opslag: niets bijhouden */
    }
  }, [slug]);
  return null;
}
