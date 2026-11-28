/**
 * components/site/ServicesOverview.tsx  (Server Component)
 *
 * Dienstenpagina, de landingsplek van alle "Onze diensten"-knoppen:
 *
 *  - de negen diensten in drie hoofdstukken (bouwen, gevonden worden,
 *    groeien), elk met een vaste intro en een bento: één groot, donker
 *    uitgelicht vlak met een groot productbeeld en twee kaarten ernaast.
 *    Dat geeft overzicht én spanning in plaats van negen gelijke blokken;
 *  - elke kaart heeft een eigen anker (/diensten#webdesign uit het megamenu
 *    en de footer landt precies goed) en opent als geheel de aanvraag met die
 *    dienst gekozen;
 *  - daaronder de pakketten per vakgebied met de overige mogelijkheden.
 *
 * Op telefoon staan de kaarten per hoofdstuk naast elkaar om door te vegen.
 */

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { Container, Section, SectionHeading } from "./Layout";
import Reveal from "./Reveal";
import { ServiceVisual } from "./ServiceVisual";
import { SwipeDots } from "./SwipeDots";
import { offerteHref } from "@/lib/offerte";
import { order } from "@/lib/motion";
import { PACKAGE_GROUPS, SERVICES, euro, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";

const HOOFDSTUKKEN = [
  {
    id: "bouwen",
    label: "Bouwen",
    titel: "Websites en webshops die verkopen",
    tekst: "Ontwerp, techniek en een checkout die converteert: alles op maat, niets uit een template.",
    diensten: ["webdesign", "development", "ecommerce"],
  },
  {
    id: "gevonden-worden",
    label: "Gevonden worden",
    titel: "Zichtbaar waar je klanten zoeken",
    tekst: "Bovenaan in Google, scherp in advertenties en opvallend op social: elke euro meetbaar.",
    diensten: ["seo", "advertising", "social"],
  },
  {
    id: "groeien",
    label: "Groeien",
    titel: "Een merk dat elke maand meer oplevert",
    tekst: "Een identiteit die klopt, data die laat zien wat werkt en AI die dag en nacht doorwerkt.",
    diensten: ["branding", "conversie", "ai"],
  },
] as const;

const byId = new Map(SERVICES.map((s) => [s.id, s]));

export function ServiceGrid() {
  return (
    <Section aria-labelledby="alle-diensten" className="pt-16 md:pt-24">
      <Container>
        <Reveal>
          <SectionHeading
            id="alle-diensten"
            eyebrow="Wat we doen"
            title={
              <>
                Negen vakgebieden.
                <br className="hidden sm:block" /> <span className="text-gradient">Eén vast team.</span>
              </>
            }
            lede="Kies waar je wilt groeien. Een tik op een dienst en je aanvraag staat al half klaar."
          />
          {/* Overzicht: de drie hoofdstukken in één regel. */}
          <nav aria-label="Hoofdstukken" className="mx-auto mt-9 flex max-w-2xl flex-wrap items-center justify-center gap-2">
            {HOOFDSTUKKEN.map((h, i) => (
              <a
                key={h.id}
                href={`#${h.id}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/80 py-1.5 pl-1.5 pr-4 text-[12.5px] font-medium text-ink backdrop-blur transition-colors hover:border-ink/25"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-[10.5px] font-semibold text-page tabular-nums">{i + 1}</span>
                {h.label}
              </a>
            ))}
          </nav>
        </Reveal>

        <div className="mt-16 space-y-20 md:mt-24 md:space-y-28">
          {HOOFDSTUKKEN.map((h, k) => {
            const [uitgelicht, ...rest] = h.diensten.map((id) => byId.get(id)!);
            return (
              <div key={h.id} id={h.id} className="scroll-mt-28 lg:grid lg:grid-cols-[minmax(0,0.78fr)_minmax(0,2fr)] lg:gap-12">
                {/* Intro van het hoofdstuk, blijft staan tijdens het scrollen. */}
                <Reveal className="lg:sticky lg:top-28 lg:self-start">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">
                    <span className="tabular-nums text-ink">0{k + 1}</span>
                    <span className="mx-2 inline-block h-px w-6 translate-y-[-3px] bg-ink/25" />
                    {h.label}
                  </p>
                  <h3 className="mt-4 max-w-sm text-[1.7rem] font-semibold leading-[1.1] tracking-[-0.025em] text-ink md:text-[2rem]">{h.titel}</h3>
                  <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-ink-muted">{h.tekst}</p>
                  <Link
                    href={offerteHref({ services: [...h.diensten] })}
                    data-bron={`Diensten: ${h.label}`}
                    className="group mt-6 hidden items-center gap-1.5 text-[13px] font-medium text-ink lg:inline-flex"
                  >
                    Offerte voor {h.label.toLowerCase()}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                </Reveal>

                <div className="mt-8 lg:mt-0">
                  <Reveal group className="swipe-row grid gap-4 md:grid-cols-2 lg:gap-5" style={{ ["--swipe-w" as string]: "84%" }}>
                    <DienstKaart dienst={uitgelicht} i={0} uitgelicht />
                    {rest.map((d, i) => (
                      <DienstKaart key={d.id} dienst={d} i={i + 1} />
                    ))}
                  </Reveal>
                  <SwipeDots />
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

/**
 * Een dienst als kaart. Uitgelicht: over de volle breedte, donker (ook in licht
 * thema) met een groot productbeeld naast de tekst. Verder: beeld boven, tekst
 * eronder. De hele kaart is één link naar de aanvraag met die dienst.
 */
function DienstKaart({ dienst: s, i, uitgelicht = false }: { dienst: Service; i: number; uitgelicht?: boolean }) {
  return (
    <article
      id={s.id}
      className={cn(
        "reveal-item group relative flex scroll-mt-32 flex-col overflow-hidden rounded-[1.75rem] border transition-[transform,box-shadow] duration-500 ease-premium hover:-translate-y-1",
        uitgelicht
          ? "deep noise isolate border-white/10 bg-page text-white shadow-[0_40px_90px_-46px_rgba(8,10,18,0.85)] md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr] md:items-stretch"
          : "card hover:shadow-[0_30px_70px_-40px_rgb(var(--glow-rgb)/0.9)]",
      )}
      style={order(i, { "--stagger": "80ms" })}
    >
      {uitgelicht && (
        <span
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-28 -z-10 h-80 w-80 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)] opacity-90"
        />
      )}
      <div className={cn("relative border-line", uitgelicht ? "aspect-[16/10] border-b md:order-2 md:aspect-auto md:min-h-[300px] md:border-b-0 md:border-l md:border-white/10" : "aspect-[16/10] border-b")}>
        <ServiceVisual id={s.id} groot={uitgelicht} className={cn(uitgelicht && "bg-white/[0.03]")} />
      </div>
      <div className={cn("relative flex flex-1 flex-col", uitgelicht ? "p-7 md:p-9" : "p-6 md:p-7")}>
        <p className={cn("text-[11px] font-medium uppercase tracking-[0.16em]", uitgelicht ? "text-white/50" : "text-ink-subtle")}>{s.short}</p>
        <h4 className={cn("mt-2 font-semibold tracking-[-0.02em]", uitgelicht ? "text-[1.75rem] leading-tight text-white md:text-[2rem]" : "text-[1.3rem] text-ink")}>{s.title}</h4>
        <p className={cn("mt-3 text-[13.5px] leading-relaxed", uitgelicht ? "max-w-md text-white/70" : "text-ink-muted")}>{s.description}</p>
        <p className={cn("mt-4 text-[12px]", uitgelicht ? "text-white/45" : "text-ink-subtle")}>{s.tags.join("  ·  ")}</p>
        <Link
          href={`/offerte?dienst=${s.id}`}
          className={cn(
            "mt-auto inline-flex items-center gap-1.5 pt-6 text-[13px] font-medium outline-none after:absolute after:inset-0 after:rounded-[inherit] focus-visible:after:ring-2 focus-visible:after:ring-brand/50",
            uitgelicht ? "text-white" : "text-ink",
          )}
        >
          {uitgelicht ? (
            <span className="btn btn-primary btn-sm pointer-events-none">
              Offerte aanvragen
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </span>
          ) : (
            <>
              Offerte aanvragen
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </>
          )}
          <span className="sr-only"> voor {s.title}</span>
        </Link>
      </div>
    </article>
  );
}

export function Packages() {
  return (
    <Section id="pakketten" aria-labelledby="pakketten-title" className="scroll-mt-20 bg-surface-sunken/60">
      <Container>
        <Reveal>
          <SectionHeading
            id="pakketten-title"
            eyebrow="Pakketten"
            title={
              <>
                Snel van start met een <span className="text-gradient">vast pakket</span>
              </>
            }
            lede="Heldere pakketten voor de meest gevraagde trajecten. Liever volledig maatwerk? Dat kan altijd."
          />
        </Reveal>

        <div className="mt-16 space-y-20">
          {PACKAGE_GROUPS.map((g) => (
            <div key={g.key}>
              <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <h3 className="text-[1.6rem] font-semibold tracking-[-0.02em] text-ink md:text-[2rem]">{g.label}</h3>
                  <p className="mt-2 max-w-xl text-[14px] text-ink-muted">{g.intro}</p>
                </div>
              </Reveal>

              <Reveal group className="swipe-row mt-8 grid gap-4 md:grid-cols-3 lg:gap-5">
                {g.packages.map((p, i) => (
                  <div key={p.title} className="reveal-item card glow-hover group flex flex-col p-7" style={order(i)}>
                    <h4 className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{p.title}</h4>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-muted">{p.description}</p>
                    <p className="mt-6 flex items-baseline gap-2.5">
                      <span className="font-display text-[2.4rem] font-semibold leading-none tracking-[-0.03em] text-ink">{euro(p.price)}</span>
                      {p.oldPrice && <span className="text-[13px] text-ink-subtle line-through">{euro(p.oldPrice)}</span>}
                    </p>
                    <ul className="mt-6 space-y-2.5">
                      {p.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-3 text-[13.5px] text-ink">
                          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-ink/[0.07] text-ink dark:bg-brand/15 dark:text-brand-fg">
                            <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    <Link href={`/offerte?pakket=${encodeURIComponent(p.title)}`} className="btn btn-outline mt-8 w-full">
                      Kies {p.title}
                    </Link>
                  </div>
                ))}
              </Reveal>
              <SwipeDots />

              <Reveal className="mt-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">Ook mogelijk</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.categories.map((c) => (
                    <li key={c} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12px] text-ink-muted transition-colors hover:border-brand/40 hover:text-ink">
                      {c}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
