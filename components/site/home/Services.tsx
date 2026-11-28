/**
 * components/site/home/Services.tsx  (Server Component)
 *
 * "Alles voor online groei, onder één dak": alle negen diensten met hun eigen
 * beelden, kleuren, gloed en zwevende labels, plus de tegel naar de aanvraag,
 * in een galerij die beweegt zoals "Zij gingen u voor" op BeterLease: kolommen
 * die bij het scrollen elk op hun eigen tempo bewegen en onderaan gelijk
 * uitkomen (ServiceGallery), aangevuld met de scan en de ervaringen.
 * Met de zachte kleurwassen erachter.
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container, Glow, Section, SectionHeading } from "../Layout";
import Reveal from "../Reveal";
import ServiceGallery from "./ServiceGallery";

export default function Services() {
  return (
    <Section id="diensten" aria-labelledby="diensten-title" className="overflow-hidden">
      <Glow />
      {/* Kleurige diepte achter de galerij. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[2%] top-[22%] h-[560px] w-[560px] bg-[radial-gradient(closest-side,rgb(99_102_241/0.10),transparent)] dark:opacity-60" />
        <div className="absolute right-[0%] top-[46%] h-[600px] w-[600px] bg-[radial-gradient(closest-side,rgb(236_72_153/0.08),transparent)] dark:opacity-50" />
        <div className="absolute bottom-[4%] left-[28%] h-[520px] w-[680px] bg-[radial-gradient(closest-side,rgb(6_182_212/0.08),transparent)] dark:opacity-50" />
      </div>

      <Container>
        <Reveal>
          <SectionHeading
            id="diensten-title"
            eyebrow="Wat we doen"
            title={
              <>
                Alles voor online groei,
                <br className="hidden sm:block" /> <span className="text-gradient">onder één dak</span>
              </>
            }
            lede="Strategie, design, development en marketing: één team dat jouw merk laat groeien, van eerste schets tot elke nieuwe lead."
          />
        </Reveal>

        <Reveal group>
          <ServiceGallery />
        </Reveal>

        <p className="mt-14 text-center text-[13px] text-ink-muted md:mt-20">
          Liever eerst alles op een rij?{" "}
          <Link href="/diensten" className="inline-flex items-center gap-1 font-semibold text-ink underline-offset-4 hover:text-brand-fg hover:underline">
            Bekijk alle diensten en pakketten
            <ArrowRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </p>
      </Container>
    </Section>
  );
}
