/**
 * app/page.tsx: de startpagina van Reactly All Access.
 *
 * Voor developers en designers: hero (video in licht, bewegende kubus in
 * donker) → componenten live en alle categorieën → van voorbeeld naar eigen
 * project → techniek om mee te spelen → het abonnement → vragen → voor wie
 * liever laat bouwen de weg naar www.reactly.nl.
 */

import type { Metadata } from "next";

import { AllAccessSection } from "@/components/site/AllAccess";
import AllAccessVragen from "@/components/site/AllAccessVragen";
import CtaBand from "@/components/site/CtaBand";
import { Container, Section } from "@/components/site/Layout";
import Reveal from "@/components/site/Reveal";
import Hero from "@/components/site/home/Hero";
import TechShowcase from "@/components/site/home/TechShowcase";
import Uitgelicht from "@/components/site/home/Uitgelicht";
import ZoWerktHet from "@/components/site/home/ZoWerktHet";
import { betalenAan } from "@/lib/all-access/stripe";
import { BIBLIOTHEEK_CIJFERS } from "@/lib/bibliotheek";

export const metadata: Metadata = {
  description: `${BIBLIOTHEEK_CIJFERS.componenten} React-componenten met Tailwind CSS v4 voor developers en designers. Bekijk ze live, kopieer de code en bouw verder: ${BIBLIOTHEEK_CIJFERS.gratis} gratis, de rest met Reactly All Access.`,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Uitgelicht />
      <ZoWerktHet />
      <TechShowcase />
      <Section id="all-access" aria-labelledby="all-access-title" className="scroll-mt-20 pt-4 md:pt-8">
        <Container>
          <Reveal>
            <AllAccessSection betalen={betalenAan()} aantallen={BIBLIOTHEEK_CIJFERS} />
          </Reveal>
        </Container>
      </Section>
      <AllAccessVragen className="scroll-mt-16 pt-0 md:pt-4" />
      <CtaBand />
    </>
  );
}
