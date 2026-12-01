/**
 * components/site/ServicesOverview.tsx  (Server Component)
 *
 * De pakketten op de dienstenpagina, per vakgebied (web en marketing): drie
 * premium prijskaarten met eigen kleur en icoon, het populairste pakket diep
 * uitgelicht, en daaronder wat er in dat vakgebied nog meer kan. Elke kaart
 * opent de aanvraag met dat pakket gekozen.
 */

import { Code2, Gauge, Megaphone, PenLine, Rocket, Search, Target, TrendingUp, type LucideIcon } from "lucide-react";

import { Container, Section, SectionHeading } from "./Layout";
import { PrijsKaart } from "./PrijsKaart";
import Reveal from "./Reveal";
import { SwipeDots } from "./SwipeDots";
import { PACKAGE_GROUPS, WEBSITE_TIERS } from "@/lib/content";

const LOOK: Record<string, { icon: LucideIcon; toon: string; uitgelicht?: boolean }> = {
  Start: { icon: Rocket, toon: "14 165 233" },
  Groei: { icon: TrendingUp, toon: "16 185 129", uitgelicht: true },
  Pro: { icon: Gauge, toon: "99 102 241" },
  "SEO Sprint": { icon: Search, toon: "16 185 129" },
  "Ads Accelerator": { icon: Target, toon: "245 158 11", uitgelicht: true },
  "Content Engine": { icon: PenLine, toon: "236 72 153" },
};

const GROEP: Record<string, { icon: LucideIcon; toon: string }> = {
  web: { icon: Code2, toon: "99 102 241" },
  marketing: { icon: Megaphone, toon: "245 158 11" },
};

export function Packages() {
  return (
    <Section id="pakketten" aria-labelledby="pakketten-title" className="relative scroll-mt-20 overflow-hidden bg-surface-sunken/60">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-40 h-[560px] w-[min(1100px,140vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(99_102_241/0.07),transparent)]" />
      </div>
      <Container className="relative">
        <Reveal>
          <SectionHeading
            id="pakketten-title"
            eyebrow="Pakketten"
            title={
              <>
                Snel van start met een <span className="text-gradient">vast pakket</span>
              </>
            }
            lede="Heldere pakketten voor de meest gevraagde trajecten, met een vaste prijs. Liever volledig maatwerk? Dat kan altijd."
          />
        </Reveal>

        <div className="mt-16 space-y-24">
          {PACKAGE_GROUPS.map((g) => {
            const groep = GROEP[g.key] ?? GROEP.web;
            return (
              <div key={g.key} style={{ ["--tone" as string]: groep.toon }}>
                <Reveal className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-[rgb(var(--tone)/0.25)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.18),rgb(var(--tone)/0.05))] text-[rgb(var(--tone))] shadow-[0_12px_28px_-14px_rgb(var(--tone)/0.9)]">
                    <groep.icon className="h-5 w-5" strokeWidth={1.9} aria-hidden />
                  </span>
                  <div>
                    <h3 className="text-[1.6rem] font-semibold tracking-[-0.02em] text-ink md:text-[2rem]">{g.label}</h3>
                    <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-ink-muted">{g.intro}</p>
                  </div>
                </Reveal>

                <Reveal group className="swipe-row mt-9 grid gap-4 md:grid-cols-3 lg:gap-5" style={{ ["--swipe-w" as string]: "84%" }}>
                  {g.packages.map((p, i) => {
                    const look = LOOK[p.title] ?? { icon: Rocket, toon: groep.toon };
                    const tier = WEBSITE_TIERS.find((t) => t.name === p.title);
                    return (
                      <PrijsKaart
                        key={p.title}
                        index={i}
                        kaart={{
                          naam: p.title,
                          prijs: p.price,
                          oudePrijs: p.oldPrice,
                          prijsNoot: p.oldPrice ? "introductieprijs, excl. btw" : "eenmalig, excl. btw",
                          omschrijving: p.description,
                          punten: p.points,
                          levering: tier?.delivery,
                          uitgelicht: look.uitgelicht,
                          toon: look.toon,
                          icon: look.icon,
                          href: `/offerte?pakket=${encodeURIComponent(p.title)}`,
                          cta: `Kies ${p.title}`,
                          bron: `Diensten pakketten: ${p.title}`,
                        }}
                      />
                    );
                  })}
                </Reveal>
                <SwipeDots />

                <Reveal className="mt-9 rounded-[1.4rem] border border-line bg-surface/70 p-5 md:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-subtle">Ook mogelijk in {g.label.toLowerCase()}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {g.categories.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12px] text-ink-muted transition-colors duration-300 hover:border-[rgb(var(--tone)/0.45)] hover:text-ink"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
