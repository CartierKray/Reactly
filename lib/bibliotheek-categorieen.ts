/**
 * lib/bibliotheek-categorieen.ts
 *
 * De categorieën van de componentenbibliotheek, los van de lijst zelf: zo
 * kunnen menu's en filters ze gebruiken zonder de hele lijst te laden.
 */

export type Toegang = "gratis" | "all-access";
export type CategorieSlug = "achtergronden" | "kaarten" | "tekst" | "knoppen" | "beweging" | "interface" | "formulieren" | "secties";

export const CATEGORIEEN: { slug: CategorieSlug; titel: string; uitleg: string }[] = [
  { slug: "achtergronden", titel: "Achtergronden", uitleg: "Sfeer achter je content: licht, sterren en rasters die leven." },
  { slug: "kaarten", titel: "Kaarten", uitleg: "Kaarten met licht, diepte en randen die bewegen." },
  { slug: "tekst", titel: "Tekst", uitleg: "Koppen en getallen die de aandacht pakken." },
  { slug: "knoppen", titel: "Knoppen", uitleg: "Knoppen die uitnodigen om te klikken." },
  { slug: "beweging", titel: "Beweging", uitleg: "Banden, banen, docks en lijsten in beweging." },
  { slug: "interface", titel: "Interface", uitleg: "Tabs, menu's, schakelaars en tijdlijnen die soepel reageren." },
  { slug: "formulieren", titel: "Formulieren", uitleg: "Velden, keuzes en uploads die prettig invullen." },
  { slug: "secties", titel: "Secties", uitleg: "Complete blokken: hero, prijzen, kenmerken, CTA en footer." },
];
