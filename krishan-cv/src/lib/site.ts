import { person } from "@/data/cv";

/**
 * Het publieke adres van de site. Volgorde:
 *  1. NEXT_PUBLIC_SITE_URL (zelf in te stellen in Vercel);
 *  2. het productie-adres dat Vercel automatisch meegeeft (*.vercel.app);
 *  3. localhost tijdens ontwikkeling.
 * Er is dus geen eigen domein nodig.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const SITE = {
  url: resolveSiteUrl(),
  title: `${person.name} — AI & Software Development · Digital Business · Commercial Strategy`,
  shortTitle: person.name,
  description:
    "Krishan Ramdin is full-stack developer en ondernemer uit Amsterdam. Hij combineert Next.js, React, TypeScript en AI-assisted development met B2B-sales, accountmanagement en business development.",
  locale: "nl_NL",
} as const;

export const NAV = [
  { id: "over", label: "Over" },
  { id: "expertise", label: "Expertise" },
  { id: "ondernemerschap", label: "Ondernemerschap" },
  { id: "ervaring", label: "Ervaring" },
  { id: "projecten", label: "Projecten" },
  { id: "opleiding", label: "Opleiding" },
  { id: "contact", label: "Contact" },
] as const;
