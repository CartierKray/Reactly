import type { Metadata } from "next";
import Link from "next/link";

import { AllAccessRibbon, AllAccessSection } from "@/components/site/AllAccess";
import CtaBand from "@/components/site/CtaBand";
import FaqList, { faqJsonLd } from "@/components/site/FaqList";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import Reveal from "@/components/site/Reveal";
import { Raster } from "@/components/site/bibliotheek/Raster";
import { BibliotheekShell } from "@/components/site/bibliotheek/Shell";
import { betalenAan } from "@/lib/all-access/stripe";
import { BIBLIOTHEEK_CIJFERS } from "@/lib/bibliotheek";
import { paginaMeta } from "@/lib/seo";

export const metadata: Metadata = paginaMeta({
  titel: "Componenten",
  beschrijving: "Premium React-componenten met Tailwind CSS v4: bekijk ze live, kopieer de code en bouw verder. Gratis componenten en alles met Reactly All Access.",
  pad: "/componenten",
});

const KENMERKEN = ["React en TypeScript", "Tailwind CSS v4", "Licht en donker", "Toegankelijk", "Kopiëren en plakken"];

const FAQ = [
  {
    q: "Wat krijg ik met All Access?",
    a: "De broncode van alle componenten in de bibliotheek, met per component de installatie, de CSS en een compleet voorbeeld. Nieuwe componenten komen er vanzelf bij zolang je abonnement loopt.",
  },
  {
    q: "Mag ik de componenten in projecten voor klanten gebruiken?",
    a: "Ja. Je mag de code gebruiken in je eigen projecten en in projecten die je voor klanten bouwt. Wat niet mag: de componenten doorverkopen of als eigen bibliotheek of template aanbieden.",
  },
  {
    q: "Hoe zeg ik op?",
    a: "Via je pas op de All Access-pagina ga je met één klik naar het klantportaal. Daar zeg je op, wijzig je je betaalmethode en vind je je facturen. Je houdt toegang tot het einde van de periode die je al betaald hebt.",
  },
  {
    q: "Werkt het met mijn project?",
    a: "De componenten zijn gemaakt voor React 18 of nieuwer met Tailwind CSS v4, in TypeScript. Ze werken in Next.js, maar ook in Vite en andere React-projecten.",
  },
];

export default function ComponentenPage() {
  const betalen = betalenAan();

  return (
    <>
      <BibliotheekShell>
        <header className="max-w-3xl">
          <nav aria-label="Kruimelpad" className="enter mb-5" style={{ ["--i" as string]: 0 }}>
            <ol className="flex items-center gap-2 text-[12px] text-ink-subtle">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-ink">
                Componenten
              </li>
            </ol>
          </nav>
          <h1
            className="enter text-[2.3rem] font-semibold leading-[1.03] tracking-[-0.03em] text-ink sm:text-[2.9rem] md:text-[3.5rem]"
            style={{ ["--i" as string]: 1 }}
          >
            Een bibliotheek vol <span className="text-gradient">premium</span> bouwstenen
          </h1>
          <p className="enter mt-5 max-w-2xl text-[14.5px] leading-relaxed text-ink-muted md:text-[16px]" style={{ ["--i" as string]: 2 }}>
            Dezelfde componenten waarmee wij razendsnelle websites bouwen. Bekijk ze live, kopieer de code en bouw verder: {BIBLIOTHEEK_CIJFERS.gratis} gratis,{" "}
            {BIBLIOTHEEK_CIJFERS.allAccess} met Reactly All Access.
          </p>
          <ul className="enter mt-6 flex flex-wrap gap-2" style={{ ["--i" as string]: 3 }}>
            {KENMERKEN.map((k) => (
              <li key={k} className="rounded-full border border-line bg-surface px-3 py-1 text-[11.5px] font-medium text-ink-muted shadow-card">
                {k}
              </li>
            ))}
          </ul>
        </header>

        <AllAccessRibbon className="mt-8 xl:hidden" />

        <div className="mt-10">
          <Raster />
        </div>
      </BibliotheekShell>

      {/* Reactly All Access: de hele bibliotheek in één abonnement. */}
      <Section id="all-access" aria-labelledby="all-access-title" className="scroll-mt-20 pt-4 md:pt-8">
        <Container>
          <Reveal>
            <AllAccessSection betalen={betalen} aantallen={BIBLIOTHEEK_CIJFERS} />
          </Reveal>
        </Container>
      </Section>

      <Section aria-labelledby="all-access-faq" className="pt-0 md:pt-4">
        <Container className="max-w-[880px]">
          <Reveal>
            <SectionHeading id="all-access-faq" eyebrow="All Access" title="Vragen over het abonnement" />
          </Reveal>
          <Reveal className="mt-10">
            <FaqList items={FAQ} name="all-access" />
          </Reveal>
        </Container>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />
      </Section>

      <CtaBand
        title={
          <>
            Liever een website <span className="text-gradient">volledig op maat?</span>
          </>
        }
      />
    </>
  );
}
