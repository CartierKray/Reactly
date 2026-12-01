import type { Metadata } from "next";

import CtaBand from "@/components/site/CtaBand";
import FaqSection from "@/components/site/FaqSection";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import Reveal from "@/components/site/Reveal";
import { Packages } from "@/components/site/ServicesOverview";
import { AanvraagSectie } from "@/components/site/diensten/AanvraagSectie";
import { DienstenHero } from "@/components/site/diensten/DienstenHero";
import { Verkenner } from "@/components/site/diensten/Verkenner";
import Process from "@/components/site/home/Process";
import TrustBand from "@/components/site/home/TrustBand";
import { FAQ_GROUPS } from "@/lib/content";
import { paginaMeta } from "@/lib/seo";

export const metadata: Metadata = paginaMeta({
  titel: "Diensten: webdesign, development, SEO & marketing",
  beschrijving: "Webdesign, webdevelopment in Next.js, SEO, Google Ads, social advertising, branding, e-commerce, CRO en AI-automatisering. Bekijk wat je krijgt en plan een gratis adviesgesprek.",
  pad: "/diensten",
});

/**
 * De dienstenpagina als salespagina: wat we doen, wat je krijgt en hoe je
 * begint. Snelle aanvraag in de kop, de verkenner per dienst, vertrouwen,
 * de complete aanvraag in stappen, pakketten, werkwijze en vragen.
 */
export default function DienstenPage() {
  return (
    <>
      <DienstenHero />

      <Section id="verkenner" aria-labelledby="verkenner-titel" className="scroll-mt-16 pt-20 md:pt-28">
        <Container>
          <Reveal>
            <SectionHeading
              id="verkenner-titel"
              eyebrow="Wat we doen"
              title={
                <>
                  Negen vakgebieden.
                  <br className="hidden sm:block" /> <span className="text-gradient">Eén vast team.</span>
                </>
              }
              lede="Kies een dienst en zie precies wat je krijgt, hoe we het aanpakken en waar de prijs begint."
            />
          </Reveal>
          <div className="mt-12">
            <Verkenner />
          </div>
        </Container>
      </Section>

      <TrustBand />

      <AanvraagSectie />

      <Packages />
      <Process />
      <FaqSection items={[...FAQ_GROUPS[0].items.slice(0, 3), ...FAQ_GROUPS[2].items.slice(0, 2)]} />
      <CtaBand />
    </>
  );
}
