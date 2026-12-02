import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Bekeken from "@/components/site/bibliotheek/Bekeken";
import { CodeToegangProvider } from "@/components/site/bibliotheek/CodeToegang";
import { Installatie } from "@/components/site/bibliotheek/Installatie";
import { OnderdeelKaart } from "@/components/site/bibliotheek/Kaart";
import { NieuwLabel, ToegangLabel } from "@/components/site/bibliotheek/Labels";
import { PropsTabel } from "@/components/site/bibliotheek/PropsTabel";
import { BibliotheekShell } from "@/components/site/bibliotheek/Shell";
import { Voorbeeld } from "@/components/site/bibliotheek/Voorbeeld";
import { ONDERDELEN, categorieVan, vindOnderdeel } from "@/lib/bibliotheek";
import { leesOnderdeel, utilsBestand } from "@/lib/bibliotheek-bron";
import { docsVan } from "@/lib/bibliotheek-docs";
import { paginaMeta } from "@/lib/seo";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return ONDERDELEN.map((o) => ({ slug: o.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const o = vindOnderdeel(params.slug);
  if (!o) return {};
  return paginaMeta({
    titel: `${o.titel}: React-component`,
    beschrijving: `${o.kort} ${o.toegang === "gratis" ? "Gratis te kopiëren" : "Met Reactly All Access"}, gebouwd met React en Tailwind CSS v4.`,
    pad: `/componenten/${o.slug}`,
  });
}

function Kop({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-24 text-[1.45rem] font-semibold tracking-[-0.02em] text-ink md:text-[1.7rem]">
      <a href={`#${id}`} className="group inline-flex items-center gap-2">
        {children}
        <span aria-hidden className="text-ink-subtle opacity-0 transition-opacity group-hover:opacity-100">
          #
        </span>
      </a>
    </h2>
  );
}

export default async function OnderdeelPagina({ params }: Props) {
  const o = vindOnderdeel(params.slug);
  if (!o) notFound();
  const docs = docsVan(o.slug);

  // Gratis: de code gaat mee in de (statische) pagina. All Access: nooit; die
  // haalt de browser met een geldige pas op bij /api/bibliotheek/code.
  const [vrij, utils] = await Promise.all([o.toegang === "gratis" ? leesOnderdeel(o) : Promise.resolve(null), utilsBestand()]);
  const categorie = categorieVan(o.categorie);
  const plek = ONDERDELEN.indexOf(o);
  const vorige = ONDERDELEN[plek - 1];
  const volgende = ONDERDELEN[plek + 1];
  const verwant = ONDERDELEN.filter((x) => x.categorie === o.categorie && x.slug !== o.slug).slice(0, 2);
  const kenmerken = [
    o.client ? "Clientcomponent" : "Ook als servercomponent",
    o.css ? "Met CSS-animatie" : "Geen extra CSS",
    "TypeScript",
    "Licht en donker",
  ];

  return (
    <BibliotheekShell huidig={o.titel}>
      <Bekeken slug={o.slug} />
      <article style={{ ["--tone" as string]: o.toon }}>
        <nav aria-label="Kruimelpad" className="enter">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-ink-subtle">
            <li>
              <Link href="/componenten" className="transition-colors hover:text-ink">
                Componenten
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={`/componenten?categorie=${categorie.slug}`} className="transition-colors hover:text-ink">
                {categorie.titel}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-ink">
              {o.titel}
            </li>
          </ol>
        </nav>

        <header className="enter mt-6 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-end md:gap-10" style={{ ["--i" as string]: 1 }}>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <ToegangLabel toegang={o.toegang} />
              {o.nieuw && <NieuwLabel />}
            </div>
            <h1 className="mt-3 text-[2.3rem] font-semibold leading-[1.02] tracking-[-0.035em] text-ink md:text-[3.2rem]">{o.titel}</h1>
          </div>
          <p className="text-[14px] leading-relaxed text-ink-muted md:pb-1.5">{docs.uitleg}</p>
        </header>

        <ul className="enter mt-6 flex flex-wrap gap-2" style={{ ["--i" as string]: 2 }}>
          {kenmerken.map((k) => (
            <li key={k} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[11.5px] font-medium text-ink-muted">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))]" />
              {k}
            </li>
          ))}
        </ul>

        <CodeToegangProvider slug={o.slug} toegang={o.toegang} vrij={vrij} utils={utils}>
          <div className="enter mt-8" style={{ ["--i" as string]: 3 }}>
            <Voorbeeld slug={o.slug} titel={o.titel} toon={o.toon} />
          </div>

          <section aria-labelledby="installatie" className="mt-20">
            <Kop id="installatie">Installatie</Kop>
            <div className="mt-8">
              <Installatie
                slug={o.slug}
                bestand={o.bestand}
                heeftCss={Boolean(o.css)}
                exports={docs.props.map((p) => p.component)}
                demoPakketten={o.demoPakketten}
              />
            </div>
          </section>
        </CodeToegangProvider>

        <section aria-labelledby="props" className="mt-20">
          <Kop id="props">Props</Kop>
          <div className="mt-8">
            <PropsTabel props={docs.props} />
          </div>
        </section>

        {verwant.length > 0 && (
          <section aria-labelledby="meer" className="mt-20">
            <Kop id="meer">Meer in {categorie.titel.toLowerCase()}</Kop>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {verwant.map((v) => (
                <li key={v.slug}>
                  <OnderdeelKaart onderdeel={v} />
                </li>
              ))}
            </ul>
          </section>
        )}

        <nav aria-label="Vorige en volgende" className="mt-20 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
          {vorige ? (
            <Link href={`/componenten/${vorige.slug}`} className="group rounded-2xl border border-line bg-surface p-4 shadow-card transition-colors hover:border-line-strong">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" aria-hidden />
                Vorige
              </span>
              <span className="mt-1.5 block text-[14px] font-semibold text-ink">{vorige.titel}</span>
            </Link>
          ) : (
            <span />
          )}
          {volgende && (
            <Link
              href={`/componenten/${volgende.slug}`}
              className="group rounded-2xl border border-line bg-surface p-4 text-right shadow-card transition-colors hover:border-line-strong"
            >
              <span className="flex items-center justify-end gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">
                Volgende
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </span>
              <span className="mt-1.5 block text-[14px] font-semibold text-ink">{volgende.titel}</span>
            </Link>
          )}
        </nav>
      </article>
    </BibliotheekShell>
  );
}
