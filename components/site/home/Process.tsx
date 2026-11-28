/**
 * components/site/home/Process.tsx  (Server Component)
 *
 * De werkwijze in vier stappen, in de opzet van "In drie stappen geregeld" op
 * BeterLease: STAP-labels met een pijl naar de volgende stap, oplopend naar
 * het merkaccent, en de stappen lichten om de beurt op (ProcessSteps).
 * Daaronder direct de eerste stap zelf. Op telefoon een veegrij.
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ButtonLink } from "../Button";
import { Container, Glow, Section, SectionHeading } from "../Layout";
import Reveal from "../Reveal";
import ProcessSteps from "./ProcessSteps";
import { PROCESS } from "@/lib/content";

export default function Process() {
  return (
    <Section id="werkwijze" aria-labelledby="werkwijze-title" className="overflow-hidden">
      <Glow />
      <Container>
        <Reveal>
          <SectionHeading
            id="werkwijze-title"
            eyebrow="Werkwijze"
            title={
              <>
                Van idee tot <span className="text-gradient">resultaat</span>
                <br className="hidden sm:block" /> in vier heldere stappen
              </>
            }
            lede="Snel, transparant en zonder verrassingen. Je weet altijd waar je staat en wat de volgende stap is."
          />
        </Reveal>

        <Reveal style={{ ["--in-y" as string]: "30px" }}>
          <ProcessSteps steps={PROCESS} />
        </Reveal>

        <Reveal className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/offerte" arrow="right">
            Start met stap 1: kennismaken
          </ButtonLink>
          <Link href="/prijzen" className="group inline-flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium text-ink-muted transition-colors hover:text-ink">
            Eerst de prijzen bekijken
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
