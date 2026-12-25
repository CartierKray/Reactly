/**
 * components/site/home/ZoWerktHet.tsx  (Server Component)
 *
 * In drie stappen van voorbeeld naar eigen project, met ernaast een component
 * dat echt draait en daaronder hoe je het gebruikt. De code van het component
 * zelf staat hier niet: die hoort bij All Access.
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CodeBlok } from "../bibliotheek/CodeBlok";
import { Podium } from "../bibliotheek/Podium";
import { Container, Section, SectionHeading } from "../Layout";
import Reveal from "../Reveal";
import Demo from "@/components/bibliotheek/demos/shimmer-button";
import { vindOnderdeel } from "@/lib/bibliotheek";
import { leesOnderdeel } from "@/lib/bibliotheek-bron";

const STAPPEN = [
  { titel: "Zoek wat je nodig hebt", tekst: "Zoek op naam of filter op categorie. Elk voorbeeld draait live, in licht en donker." },
  { titel: "Kopieer de code", tekst: "Met All Access krijg je van elk component de React-bestanden met Tailwind CSS v4. Geen extra pakket: de code staat in je eigen project." },
  { titel: "Maak het van jezelf", tekst: "Pas kleuren, tekst en beweging aan via duidelijke props, of duik in de code en ga verder." },
];

export default async function ZoWerktHet() {
  const onderdeel = vindOnderdeel("shimmer-button")!;
  const { demo } = await leesOnderdeel(onderdeel);

  return (
    <Section aria-labelledby="zo-werkt-het" className="overflow-hidden">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="zo-werkt-het"
            align="left"
            eyebrow="Zo werkt het"
            title={
              <>
                Van voorbeeld naar <span className="text-gradient">jouw project</span>
              </>
            }
          />
          <ol className="mt-9 space-y-7">
            {STAPPEN.map(({ titel, tekst }, i) => (
              <li key={titel} className="flex gap-4">
                <span
                  aria-hidden
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong bg-surface text-[12px] font-semibold text-ink shadow-card"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="pt-1 text-[15px] font-semibold tracking-[-0.01em] text-ink">{titel}</h3>
                  <p className="mt-1.5 max-w-md text-[13.5px] leading-relaxed text-ink-muted">{tekst}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link href="/componenten/installatie" className="btn btn-outline group mt-9">
            Bekijk de installatie
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>

        <Reveal className="min-w-0" style={{ ["--in-y" as string]: "40px" }}>
          <Podium toon={onderdeel.toon} className="grid h-52 rounded-t-[1.6rem] border border-b-0 border-line">
            <Demo />
          </Podium>
          <CodeBlok bestand={demo} inklapbaar={false} className="rounded-t-none" />
        </Reveal>
      </Container>
    </Section>
  );
}
