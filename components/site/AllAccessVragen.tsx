/**
 * components/site/AllAccessVragen.tsx  (Server Component)
 *
 * De vragen over het abonnement, als blok onderaan een pagina. Zet
 * `zoekmachine` op één pagina aan: daar krijgt Google ze als FAQ mee.
 */

import FaqList, { faqJsonLd } from "./FaqList";
import { Container, Section, SectionHeading } from "./Layout";
import Reveal from "./Reveal";
import { VRAGEN } from "@/lib/all-access/aanbod";

export default function AllAccessVragen({ zoekmachine = false, className }: { zoekmachine?: boolean; className?: string }) {
  return (
    <Section id="vragen" aria-labelledby="vragen-titel" className={className}>
      <Container className="max-w-[880px]">
        <Reveal>
          <SectionHeading id="vragen-titel" eyebrow="All Access" title="Vragen over het abonnement" />
        </Reveal>
        <Reveal className="mt-10">
          <FaqList items={VRAGEN} name="all-access" />
        </Reveal>
      </Container>
      {zoekmachine && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(VRAGEN)) }} />}
    </Section>
  );
}
