/**
 * lib/bibliotheek-categorieen.ts
 *
 * De categorieën van de componentenbibliotheek, los van de lijst zelf: zo
 * kunnen menu's en filters ze gebruiken zonder de hele lijst te laden.
 */

import {
  GalleryVerticalEnd,
  LayoutTemplate,
  MousePointerClick,
  Orbit,
  PanelsTopLeft,
  TextCursorInput,
  Type,
  Wallpaper,
  type LucideIcon,
} from "lucide-react";

export type Toegang = "gratis" | "all-access";
export type CategorieSlug = "achtergronden" | "kaarten" | "tekst" | "knoppen" | "beweging" | "interface" | "formulieren" | "secties";

export const CATEGORIEEN: { slug: CategorieSlug; titel: string; uitleg: string; icon: LucideIcon }[] = [
  { slug: "achtergronden", titel: "Achtergronden", uitleg: "Sfeer achter je content: licht, sterren en rasters die leven.", icon: Wallpaper },
  { slug: "kaarten", titel: "Kaarten", uitleg: "Kaarten met licht, diepte en randen die bewegen.", icon: GalleryVerticalEnd },
  { slug: "tekst", titel: "Tekst", uitleg: "Koppen en getallen die de aandacht pakken.", icon: Type },
  { slug: "knoppen", titel: "Knoppen", uitleg: "Knoppen die uitnodigen om te klikken.", icon: MousePointerClick },
  { slug: "beweging", titel: "Beweging", uitleg: "Banden, banen, docks en lijsten in beweging.", icon: Orbit },
  { slug: "interface", titel: "Interface", uitleg: "Tabs, menu's, schakelaars en tijdlijnen die soepel reageren.", icon: PanelsTopLeft },
  { slug: "formulieren", titel: "Formulieren", uitleg: "Velden, keuzes en uploads die prettig invullen.", icon: TextCursorInput },
  { slug: "secties", titel: "Secties", uitleg: "Complete blokken: hero, prijzen, kenmerken, CTA en footer.", icon: LayoutTemplate },
];
