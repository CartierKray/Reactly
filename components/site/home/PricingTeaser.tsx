/**
 * components/site/home/PricingTeaser.tsx  (Server Component)
 *
 * Prijzen op de homepage: "websites vanaf € 499" als anker, de vier pakketten
 * als premium prijskaarten (eigen kleur, wat erin zit, het AI-onderdeel en
 * de levertijd; Groei diep uitgelicht) en daaronder vertrouwen en twee wegen
 * verder: zelf samenstellen of een gratis website-scan. Elke kaart opent de
 * aanvraag met dat pakket als venster.
 */

import Link from "next/link";
import { ArrowRight, Clock, Gauge, Rocket, ShieldCheck, Sparkles, TrendingUp, Wand2 } from "lucide-react";

import { Container, Section, SectionHeading } from "../Layout";
import { PrijsKaart } from "../PrijsKaart";
import Reveal from "../Reveal";
import { SwipeDots } from "../SwipeDots";
import { PRICE_FROM, WEBSITE_TIERS, euro } from "@/lib/content";
import { offerteHref } from "@/lib/offerte";

const LOOK = {
  start: { icon: Rocket, toon: "14 165 233" },
  groei: { icon: TrendingUp, toon: "16 185 129" },
  pro: { icon: Gauge, toon: "99 102 241" },
  maatwerk: { icon: Sparkles, toon: "139 92 246" },
} as const;

const BELOFTES = [
  { icon: ShieldCheck, tekst: "Vaste prijs, geen verrassingen" },
  { icon: Clock, tekst: "Voorstel binnen 24 uur" },
  { icon: Sparkles, tekst: "Altijd uit te breiden met AI" },
];

export default function PricingTeaser() {
  return (
    <Section aria-labelledby="prijzen-title" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 h-[520px] w-[min(1100px,140vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(16_185_129/0.08),transparent)]" />
      </div>
      <Container>
        <Reveal>
          <SectionHeading
            id="prijzen-title"
            eyebrow="Heldere prijzen"
            title={
              <>
                Websites vanaf <span className="text-gradient">{euro(PRICE_FROM)}</span>
              </>
            }
            lede="Begin klein en groei mee: elk pakket is uit te breiden met AI die dag en nacht leads voor je binnenhaalt."
          />
        </Reveal>

        <Reveal group className="swipe-row mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5" style={{ ["--swipe-w" as string]: "82%" }}>
          {WEBSITE_TIERS.map((t, i) => {
            const look = LOOK[t.id as keyof typeof LOOK] ?? LOOK.start;
            return (
              <PrijsKaart
                key={t.id}
                index={i}
                kaart={{
                  naam: t.name,
                  prijs: t.price,
                  prijsNoot: t.price ? "eenmalig, excl. btw" : "voorstel binnen 24 uur",
                  omschrijving: t.summary,
                  punten: t.features.slice(0, 3),
                  ai: t.ai,
                  levering: t.delivery,
                  uitgelicht: t.highlight,
                  toon: look.toon,
                  icon: look.icon,
                  href: offerteHref({ pakket: t.name, services: t.services }),
                  cta: t.price ? `Kies ${t.name}` : "Vraag een voorstel aan",
                  bron: `Homepage prijzen: ${t.name}`,
                }}
              />
            );
          })}
        </Reveal>
        <SwipeDots />

        <Reveal className="mt-10 flex flex-col items-center gap-6">
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5">
            {BELOFTES.map(({ icon: Icon, tekst }) => (
              <li key={tekst} className="inline-flex items-center gap-2 text-[12.5px] text-ink-muted">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-surface-sunken text-ink">
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                </span>
                {tekst}
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/prijzen#samenstellen" className="btn btn-outline group">
              Stel je pakket samen
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link href="/prijzen#scan" className="inline-flex items-center gap-2 px-3 py-2 text-[12.5px] font-medium text-ink-muted transition-colors hover:text-ink">
              <Wand2 className="h-4 w-4" aria-hidden />
              Of vraag een gratis website-scan aan
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
