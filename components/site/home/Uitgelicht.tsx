/**
 * components/site/home/Uitgelicht.tsx  (Server Component)
 *
 * Direct onder de hero: zes componenten live, elk uit een andere hoek van de
 * bibliotheek, en daaronder alle categorieën met hun aantal. Zo zie je in één
 * oogopslag wat erin zit.
 */

import { ArrowUpRight } from "lucide-react";

import { ButtonLink, IconTile } from "../Button";
import { OnderdeelKaart } from "../bibliotheek/Kaart";
import { Container, Glow, Section, SectionHeading } from "../Layout";
import Reveal from "../Reveal";
import { BIBLIOTHEEK_CIJFERS, ONDERDELEN, PER_CATEGORIE } from "@/lib/bibliotheek";
import { order } from "@/lib/motion";

const KEUZE = ["bento-grid", "command-palette", "animated-beam", "form-wizard", "aurora", "pricing-table"];

export default function Uitgelicht() {
  const kaarten = KEUZE.flatMap((slug) => ONDERDELEN.find((o) => o.slug === slug) ?? []);
  return (
    <Section id="start" aria-labelledby="uitgelicht-titel">
      <Glow />
      <Container>
        <Reveal>
          <SectionHeading
            id="uitgelicht-titel"
            eyebrow="De bibliotheek"
            title={
              <>
                Bekijk ze <span className="text-gradient">live</span>, kopieer de code
              </>
            }
            lede="Elk component heeft een eigen pagina met een werkend voorbeeld, de code en alle instellingen. Van een enkele knop tot een complete sectie."
          />
        </Reveal>

        <Reveal group as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {kaarten.map((o, i) => (
            <li key={o.slug} className="reveal-item" style={order(i, { "--stagger": "70ms" })}>
              <OnderdeelKaart onderdeel={o} />
            </li>
          ))}
        </Reveal>

        {/* Gewone links: het overzicht leest de categorie uit het adres bij het laden. */}
        <Reveal group as="ul" className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PER_CATEGORIE.map((c, i) => (
            <li key={c.slug} className="reveal-item" style={order(i, { "--stagger": "45ms" })}>
              <a
                href={`/componenten?categorie=${c.slug}`}
                className="group flex h-full items-center gap-3.5 rounded-2xl border border-line bg-surface p-3.5 shadow-card transition-colors duration-300 hover:border-line-strong"
              >
                <IconTile icon={c.icon} className="h-10 w-10 max-sm:hidden" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-ink">{c.titel}</span>
                  <span className="block text-[11.5px] tabular-nums text-ink-muted">{c.onderdelen.length} componenten</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </a>
            </li>
          ))}
        </Reveal>

        <Reveal className="mt-10 flex justify-center">
          <ButtonLink href="/componenten" size="lg" arrow="right">
            Alle {BIBLIOTHEEK_CIJFERS.componenten} componenten
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
