/**
 * lib/seo.ts
 *
 * Metadata per pagina, inclusief Open Graph en Twitter. Zonder eigen
 * openGraph erft een pagina die van de homepage (titel én adres), waardoor
 * een gedeelde link of een Meta-advertentie de verkeerde kaart toont. Deze
 * helper zet titel, beschrijving, canonical en de deelkaart in één keer goed.
 */

import type { Metadata } from "next";

import { SITE } from "./site";

export function paginaMeta({
  titel,
  beschrijving,
  pad,
  index = true,
}: {
  /** Zonder "| Reactly All Access": dat voegt de template toe. */
  titel: string;
  beschrijving: string;
  /** Het pad, bijvoorbeeld "/componenten/installatie". */
  pad: string;
  /** false: niet in zoekmachines (links worden wel gevolgd). */
  index?: boolean;
}): Metadata {
  const volledig = `${titel} | ${SITE.titel}`;
  return {
    title: titel,
    description: beschrijving,
    alternates: { canonical: pad },
    openGraph: {
      type: "website",
      locale: "nl_NL",
      siteName: SITE.titel,
      url: pad,
      title: volledig,
      description: beschrijving,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: volledig }],
    },
    twitter: { card: "summary_large_image", title: volledig, description: beschrijving },
    ...(index ? {} : { robots: { index: false, follow: true } }),
  };
}
