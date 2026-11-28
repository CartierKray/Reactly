/**
 * components/site/home/AchterDeSchermen.tsx  (Server Component)
 *
 * Onderaan de homepage: een kijkje in de studio op een draaiende 3D-ring
 * (AxisRing), zoals op BeterLease. De teamfoto's die eerder in het blok
 * "Waarom Reactly" stonden, hebben hier een rustiger, mooiere plek.
 */

import { Container, Section, SectionHeading } from "../Layout";
import Reveal from "../Reveal";
import AxisRing from "./AxisRing";

export default function AchterDeSchermen() {
  return (
    <Section aria-labelledby="studio-title" className="overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            id="studio-title"
            eyebrow="Achter de schermen"
            title={
              <>
                Een kijkje in <span className="text-gradient">de studio</span>
              </>
            }
            lede="Workshops, sprints en één vast team dat met je meedenkt. Sleep of veeg om rond te kijken."
          />
        </Reveal>
        <Reveal className="mt-12 md:mt-16" style={{ ["--in-y" as string]: "40px" }}>
          <AxisRing />
        </Reveal>
      </Container>
    </Section>
  );
}
