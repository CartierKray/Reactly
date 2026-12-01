import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Clock, Gauge, PenLine, Rocket, Search, ShieldCheck, Sparkles, Target, TrendingUp } from "lucide-react";

import CtaBand from "@/components/site/CtaBand";
import FaqSection from "@/components/site/FaqSection";
import { Container, Section, SectionHeading } from "@/components/site/Layout";
import { PrijsKaart } from "@/components/site/PrijsKaart";
import Reveal from "@/components/site/Reveal";
import { SwipeDots } from "@/components/site/SwipeDots";
import { TrustpilotStars } from "@/components/site/Trust";
import { SnelleAanvraag } from "@/components/site/diensten/SnelleAanvraag";
import TrustBand from "@/components/site/home/TrustBand";
import { PACKAGE_GROUPS, SERVICES, WEBSITE_TIERS, euro } from "@/lib/content";
import { DIENST_DETAILS } from "@/lib/diensten";
import { LANDINGEN, vindLanding } from "@/lib/landing";
import { order } from "@/lib/motion";
import { offerteHref } from "@/lib/offerte";
import { paginaMeta } from "@/lib/seo";
import { SITE } from "@/lib/site";

/**
 * app/diensten/[dienst]/page.tsx
 *
 * Een landingspagina per dienst, voor Google Ads, Meta Ads en zoekverkeer:
 * één belofte, het formulier meteen in beeld (met de dienst al gekozen),
 * wat je krijgt, hoe we het aanpakken, de prijs, vertrouwen en de vragen.
 * Met Service- en BreadcrumbList-data voor Google.
 */

type Props = { params: { dienst: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDINGEN.map((l) => ({ dienst: l.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const l = vindLanding(params.dienst);
  if (!l) return {};
  return paginaMeta({ titel: l.titel, beschrijving: l.beschrijving, pad: `/diensten/${l.slug}` });
}

const WEB_LOOK = {
  start: { icon: Rocket, toon: "14 165 233" },
  groei: { icon: TrendingUp, toon: "16 185 129" },
  pro: { icon: Gauge, toon: "99 102 241" },
  maatwerk: { icon: Sparkles, toon: "139 92 246" },
} as const;

const MARKETING_LOOK: Record<string, { icon: typeof Search; toon: string; uitgelicht?: boolean }> = {
  "SEO Sprint": { icon: Search, toon: "16 185 129" },
  "Ads Accelerator": { icon: Target, toon: "245 158 11", uitgelicht: true },
  "Content Engine": { icon: PenLine, toon: "236 72 153" },
};

export default function DienstLandingPagina({ params }: Props) {
  const l = vindLanding(params.dienst);
  if (!l) notFound();
  const s = SERVICES.find((x) => x.id === l.dienst);
  const d = DIENST_DETAILS[l.dienst];
  if (!s || !d) notFound();
  const Icon = s.icon;
  const url = `${SITE.url}/diensten/${l.slug}`;
  const anderen = LANDINGEN.filter((x) => x.slug !== l.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      serviceType: s.title,
      description: l.beschrijving,
      url,
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: { "@type": "Country", name: "Nederland" },
      ...(d.vanaf
        ? {
            offers: {
              "@type": "Offer",
              price: d.vanaf,
              priceCurrency: "EUR",
              priceSpecification: { "@type": "PriceSpecification", minPrice: d.vanaf, priceCurrency: "EUR", valueAddedTaxIncluded: false },
              url,
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Diensten", item: `${SITE.url}/diensten` },
        { "@type": "ListItem", position: 3, name: s.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Kop: belofte links, formulier rechts (op telefoon direct eronder). */}
      <section
        aria-labelledby="landing-titel"
        className="deep noise relative isolate overflow-hidden bg-page pt-[var(--nav-h)] text-white"
        style={{ ["--tone" as string]: d.toon }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <Image src="/images/header-bg-3.webp" alt="" fill priority sizes="100vw" className="object-cover object-[70%_40%] opacity-25" />
          <div className="absolute inset-0 bg-[linear-gradient(100deg,hsl(var(--page))_15%,hsl(var(--page)/0.78)_55%,hsl(var(--page)/0.45))]" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[hsl(var(--page))] to-transparent" />
          <div className="absolute -left-40 top-0 h-[560px] w-[560px] bg-[radial-gradient(closest-side,rgb(var(--tone)/0.28),transparent)]" />
          <div className="absolute -right-24 bottom-0 h-[520px] w-[620px] bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
          <div className="bg-grid mask-radial absolute inset-0 opacity-[0.1]" />
        </div>

        <Container className="grid items-start gap-12 pb-16 pt-10 md:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-24 lg:pt-16">
          <div className="lg:pt-6">
            <nav aria-label="Kruimelpad" className="enter mb-7">
              <ol className="flex flex-wrap items-center gap-2 text-[12px] text-white/50">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">
                    Home
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li>
                  <Link href="/diensten" className="transition-colors hover:text-white">
                    Diensten
                  </Link>
                </li>
                <li aria-hidden>/</li>
                <li aria-current="page" className="text-white">
                  {s.title}
                </li>
              </ol>
            </nav>

            <p className="enter inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.05] py-1.5 pl-1.5 pr-3.5 text-[12px] font-medium text-white/80" style={{ ["--i" as string]: 1 }}>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-[rgb(var(--tone)/0.2)] text-[rgb(var(--tone))]">
                <Icon className="h-3.5 w-3.5" aria-hidden />
              </span>
              {s.title}
            </p>
            <h1 id="landing-titel" className="enter mt-6 text-[2.4rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-[3rem] md:text-[3.6rem]" style={{ ["--i" as string]: 2 }}>
              {l.h1}
            </h1>
            <p className="enter mt-6 max-w-xl text-[15px] leading-relaxed text-white/70 md:text-[16.5px]" style={{ ["--i" as string]: 3 }}>
              {l.intro}
            </p>

            <div className="enter mt-8 flex flex-wrap items-center gap-3" style={{ ["--i" as string]: 4 }}>
              <span className="inline-flex items-baseline gap-2 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-2.5">
                <span className="text-[11px] uppercase tracking-[0.16em] text-white/50">{d.vanaf ? "Vanaf" : "Prijs"}</span>
                <span className="text-[1.25rem] font-semibold tracking-[-0.02em]">{d.vanaf ? euro(d.vanaf) : "Op maat"}</span>
                <span className="text-[11.5px] text-white/50">{d.vanaf ? `${d.prijsNoot}, excl. btw` : "voorstel binnen 24 uur"}</span>
              </span>
              <a href="#formulier" className="btn btn-primary group lg:hidden">
                Gratis adviesgesprek
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
              </a>
            </div>

            <ul className="enter mt-9 grid max-w-xl gap-3 sm:grid-cols-2" style={{ ["--i" as string]: 5 }}>
              {d.levert.slice(0, 4).map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-[13.5px] text-white/80">
                  <span className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-[rgb(var(--tone)/0.2)] text-[rgb(var(--tone))]">
                    <Check className="h-2.5 w-2.5" strokeWidth={3.2} aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>

            <div className="enter mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[12.5px] text-white/60" style={{ ["--i" as string]: 6 }}>
              <span className="inline-flex items-center gap-2">
                <TrustpilotStars className="h-[16px] w-[86px]" />
                <span>
                  <strong className="font-semibold text-white">4,8</strong> / 5
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4" aria-hidden />
                Reactie binnen 24 uur
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" aria-hidden />
                Vaste prijs vooraf
              </span>
            </div>
          </div>

          <div id="formulier" className="enter relative scroll-mt-24" style={{ ["--i" as string]: 3 }}>
            <div aria-hidden className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(closest-side,rgb(var(--tone)/0.35),transparent)] blur-2xl" />
            <div aria-hidden className="pass-rand absolute -inset-px rounded-[calc(1.8rem+1px)] opacity-60" />
            <div className="relative overflow-hidden rounded-[1.8rem] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255/0.08),rgb(255_255_255/0.03))] shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.12)] backdrop-blur-xl">
              <SnelleAanvraag dienst={l.dienst} bron={`Landingspagina: ${s.title}`} meerHref={offerteHref({ services: [l.dienst] })} />
            </div>
          </div>
        </Container>
      </section>

      {/* Wat je krijgt */}
      <Section aria-labelledby="krijgt-titel" style={{ ["--tone" as string]: d.toon }}>
        <Container>
          <Reveal>
            <SectionHeading id="krijgt-titel" eyebrow="Wat je krijgt" title={<>{s.title}, compleet geregeld</>} lede={d.belofte} />
          </Reveal>
          <Reveal group className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {d.levert.map((t, i) => (
              <div
                key={t}
                className="reveal-item group relative overflow-hidden rounded-[1.5rem] border border-line bg-surface p-6 transition-[border-color,box-shadow,transform] duration-500 ease-premium hover:-translate-y-1 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_30px_70px_-40px_rgb(var(--tone)/0.8)]"
                style={order(i)}
              >
                <span aria-hidden className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full bg-[radial-gradient(closest-side,rgb(var(--tone)/0.14),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-[rgb(var(--tone)/0.25)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.2),rgb(var(--tone)/0.05))] text-[rgb(var(--tone))]">
                  <Check className="h-[18px] w-[18px]" strokeWidth={2.4} aria-hidden />
                </span>
                <p className="mt-4 text-[15px] font-semibold tracking-[-0.01em] text-ink">{t}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Aanpak */}
      <Section aria-labelledby="aanpak-titel" className="bg-surface-sunken/60" style={{ ["--tone" as string]: d.toon }}>
        <Container>
          <Reveal>
            <SectionHeading id="aanpak-titel" eyebrow="Zo pakken we het aan" title="In drie heldere stappen" lede="Je weet altijd waar je staat, wat de volgende stap is en wat het kost." />
          </Reveal>
          <Reveal group className="mt-12 grid gap-4 md:grid-cols-3">
            {d.stappen.map(([titel, tekst], i) => (
              <div key={titel} className="reveal-item relative overflow-hidden rounded-[1.6rem] border border-line bg-surface p-7" style={order(i)}>
                <span
                  aria-hidden
                  className="absolute -bottom-6 -right-1 select-none bg-[linear-gradient(180deg,rgb(var(--tone)/0.24),rgb(var(--tone)/0)_78%)] bg-clip-text text-[7.5rem] font-semibold leading-none tracking-[-0.06em] text-transparent"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative rounded-full bg-[rgb(var(--tone))] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white">Stap {i + 1}</span>
                <p className="relative mt-6 text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{titel}</p>
                <p className="relative mt-2 text-[13.5px] leading-relaxed text-ink-muted">{tekst}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </Section>

      {/* Prijzen */}
      <Section aria-labelledby="prijs-titel">
        <Container>
          <Reveal>
            <SectionHeading
              id="prijs-titel"
              eyebrow="Investering"
              title={
                d.vanaf ? (
                  <>
                    {s.title} vanaf <span className="text-gradient">{euro(d.vanaf)}</span>
                  </>
                ) : (
                  <>Maatwerk, met een vaste prijs vooraf</>
                )
              }
              lede="Altijd een heldere prijs vooraf, excl. btw. Twijfel je welk pakket past? In het adviesgesprek denken we eerlijk met je mee."
            />
          </Reveal>

          {l.pakketten === "web" && (
            <>
              <Reveal group className="swipe-row mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5" style={{ ["--swipe-w" as string]: "82%" }}>
                {WEBSITE_TIERS.map((t, i) => {
                  const look = WEB_LOOK[t.id as keyof typeof WEB_LOOK] ?? WEB_LOOK.start;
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
                        bron: `Landingspagina ${s.title}: ${t.name}`,
                      }}
                    />
                  );
                })}
              </Reveal>
              <SwipeDots />
            </>
          )}

          {l.pakketten === "marketing" && (
            <>
              <Reveal group className="swipe-row mt-12 grid gap-4 md:grid-cols-3 lg:gap-5" style={{ ["--swipe-w" as string]: "84%" }}>
                {(PACKAGE_GROUPS.find((g) => g.key === "marketing")?.packages ?? []).map((p, i) => {
                  const look = MARKETING_LOOK[p.title] ?? { icon: Search, toon: d.toon };
                  return (
                    <PrijsKaart
                      key={p.title}
                      index={i}
                      kaart={{
                        naam: p.title,
                        prijs: p.price,
                        oudePrijs: p.oldPrice,
                        prijsNoot: p.oldPrice ? "introductieprijs, excl. btw" : "excl. btw",
                        omschrijving: p.description,
                        punten: p.points,
                        uitgelicht: look.uitgelicht,
                        toon: look.toon,
                        icon: look.icon,
                        href: `/offerte?pakket=${encodeURIComponent(p.title)}&dienst=${l.dienst}`,
                        cta: `Kies ${p.title}`,
                        bron: `Landingspagina ${s.title}: ${p.title}`,
                      }}
                    />
                  );
                })}
              </Reveal>
              <SwipeDots />
            </>
          )}

          {!l.pakketten && (
            <Reveal className="mx-auto mt-12 max-w-2xl">
              <div className="deep noise relative isolate overflow-hidden rounded-[1.8rem] border border-white/10 bg-page p-8 text-center text-white after:rounded-[inherit] sm:p-10" style={{ ["--tone" as string]: d.toon }}>
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-56 bg-[radial-gradient(80%_100%_at_50%_0%,rgb(var(--tone)/0.3),transparent_70%)]" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55">{d.vanaf ? `Vanaf, ${d.prijsNoot}` : "Maatwerk"}</p>
                <p className="mt-3 text-[3rem] font-semibold leading-none tracking-[-0.04em]">{d.vanaf ? euro(d.vanaf) : "Op maat"}</p>
                <p className="mx-auto mt-4 max-w-md text-[13.5px] leading-relaxed text-white/65">
                  {d.vanaf ? "Excl. btw. Na het adviesgesprek krijg je binnen 24 uur een voorstel op maat, met planning en investering." : "Je krijgt binnen 24 uur een voorstel met een vaste prijs, planning en wat het je oplevert."}
                </p>
                <a href="#formulier" className="btn btn-primary group mt-7">
                  Plan een gratis adviesgesprek
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </a>
              </div>
            </Reveal>
          )}
        </Container>
      </Section>

      <TrustBand />

      <FaqSection
        items={l.faq}
        title={
          <>
            Vragen over <span className="text-gradient">{s.title.toLowerCase()}</span>
          </>
        }
        lede="De vragen die we het vaakst krijgen. Staat de jouwe er niet tussen? Stel hem in het adviesgesprek."
      />

      {/* Andere diensten: interne links */}
      <Section aria-labelledby="anderen-titel" className="pt-0 md:pt-0">
        <Container>
          <Reveal>
            <h2 id="anderen-titel" className="text-[1.2rem] font-semibold tracking-[-0.01em] text-ink">
              Meer van Reactly
            </h2>
          </Reveal>
          <Reveal group className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {anderen.map((x, i) => {
              const sx = SERVICES.find((y) => y.id === x.dienst);
              const dx = DIENST_DETAILS[x.dienst];
              if (!sx || !dx) return null;
              const IconX = sx.icon;
              return (
                <Link
                  key={x.slug}
                  href={`/diensten/${x.slug}`}
                  style={{ ...order(i), ["--tone" as string]: dx.toon }}
                  className="reveal-item group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition-[border-color,transform] duration-500 hover:-translate-y-0.5 hover:border-[rgb(var(--tone)/0.45)]"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[rgb(var(--tone)/0.12)] text-[rgb(var(--tone))]">
                    <IconX className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[13.5px] font-semibold text-ink">{sx.title}</span>
                    <span className="block truncate text-[11.5px] text-ink-muted">{dx.vanaf ? `vanaf ${euro(dx.vanaf)}` : "maatwerk"}</span>
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-ink-subtle transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
                </Link>
              );
            })}
          </Reveal>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
