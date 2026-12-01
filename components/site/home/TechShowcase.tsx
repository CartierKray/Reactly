/**
 * components/site/home/TechShowcase.tsx  (Server Component)
 *
 * "Gebouwd met de nieuwste technieken": eerst direct zichtbaar premium
 * webdesign (een schuin weglopende wand met echte ontwerpen, met zwevende
 * glazen labels op verschillende diepte rond de plaquette), daarna het interactieve techniekraster (filters, dark
 * mode, 3D, easing, verlopen). De kaarten van dat raster zijn diepe vlakken:
 * nachtblauw in licht, bijna zwart in donker, dus ze passen in elk thema.
 * Het raster zelf laadt pas vlak voordat het in beeld komt (LazyShowcase).
 */

import Image from "next/image";
import { Accessibility, Code2, Gauge, Layers, PenTool, Search, Sparkles, type LucideIcon } from "lucide-react";

import { Wordmark } from "../Brand";
import { Container, Section, SectionHeading } from "../Layout";
import Reveal from "../Reveal";
import { RubikCube } from "../RubikCube";
import LazyShowcase from "./LazyShowcase";

/** Zwevende labels rond de plaquette: dichtbij (scherp en groot) of verder weg (kleiner, zachter). */
const LABELS: { icon: LucideIcon; titel: string; sub: string; toon: string; plek: string; ver?: boolean; duur: string; vertraging: string }[] = [
  { icon: PenTool, titel: "Pixel-perfect design", sub: "Van ontwerp tot code", toon: "99 102 241", plek: "left-2 top-[1%] origin-top-left sm:left-[9%] sm:top-[13%]", duur: "7s", vertraging: "0s" },
  { icon: Gauge, titel: "Core Web Vitals", sub: "Gebouwd op snelheid", toon: "16 185 129", plek: "right-2 bottom-[1%] origin-bottom-right sm:bottom-auto sm:right-[10%] sm:top-[8%]", duur: "8s", vertraging: "-2.4s" },
  { icon: Accessibility, titel: "Toegankelijk", sub: "WCAG-richtlijnen", toon: "14 165 233", plek: "hidden sm:flex sm:left-[14%] sm:bottom-[11%]", duur: "7.5s", vertraging: "-4.1s" },
  { icon: Layers, titel: "Eigen design system", sub: "Consistent in elk detail", toon: "245 158 11", plek: "hidden sm:flex sm:right-[12%] sm:bottom-[17%]", duur: "8.5s", vertraging: "-1.3s" },
  { icon: Search, titel: "SEO-proof", sub: "Techniek die Google snapt", toon: "236 72 153", plek: "hidden lg:flex lg:left-[2.5%] lg:top-[47%]", ver: true, duur: "9s", vertraging: "-3.2s" },
  { icon: Code2, titel: "Next.js & Tailwind", sub: "Snel en schaalbaar", toon: "139 92 246", plek: "hidden lg:flex lg:right-[2.5%] lg:top-[52%]", ver: true, duur: "9.5s", vertraging: "-5.6s" },
];

export default function TechShowcase() {
  return (
    <Section aria-labelledby="tech-title" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid mask-radial absolute inset-x-0 top-0 h-[1100px] opacity-50 dark:opacity-35" />
        <div className="absolute left-1/2 top-[14%] h-[700px] w-[min(1300px,160vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/0.10),transparent)]" />
      </div>

      <Container>
        <Reveal>
          <SectionHeading
            id="tech-title"
            eyebrow="Webdesign op maat"
            title={
              <>
                Gebouwd met de <span className="text-gradient">nieuwste technieken</span>
              </>
            }
            lede="Van filters en 3D-transforms tot vloeiende animaties en dark mode: wij beheersen elk detail, zodat jouw website niet alleen mooi is, maar ook razendsnel."
          />
        </Reveal>
      </Container>

      {/* Ontwerpwand: echte ontwerpen, schuin weglopend in de diepte. */}
      <Reveal className="relative mt-12 h-[340px] sm:h-[440px] md:mt-16 lg:h-[540px]" style={{ ["--in-y" as string]: "50px" }}>
        <div
          aria-hidden
          className="absolute inset-0 overflow-hidden [perspective:2200px] [mask-image:radial-gradient(64%_70%_at_50%_50%,#000_45%,transparent_100%)]"
        >
          <div className="absolute left-1/2 top-1/2 w-[1100px] -translate-x-1/2 -translate-y-1/2 [transform:rotateX(46deg)_rotateZ(-16deg)] sm:w-[1400px] lg:w-[1700px]">
            <Image
              src="/images/cta-1.png"
              alt=""
              width={3838}
              height={4042}
              sizes="(min-width: 1024px) 1700px, (min-width: 640px) 1400px, 1100px"
              className="h-auto w-full rounded-[2rem] shadow-[0_60px_120px_-40px_rgba(15,20,60,0.55)] dark:shadow-[0_60px_120px_-40px_rgba(0,0,0,0.9)]"
            />
          </div>
        </div>
        {/* Lichtval en zachte overgang naar de pagina. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_50%_at_50%_45%,rgb(var(--glow-rgb)/0.16),transparent)]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-t from-transparent to-[hsl(var(--page))]" />
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[hsl(var(--page))]" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-[14%] bg-gradient-to-l from-transparent to-[hsl(var(--page))]" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-[14%] bg-gradient-to-r from-transparent to-[hsl(var(--page))]" />

        {/* Zwevende glazen labels, op verschillende diepte rond de plaquette. */}
        {LABELS.map(({ icon: Icon, titel, sub, toon, plek, ver, duur, vertraging }) => (
          <div
            key={titel}
            aria-hidden
            className={`absolute z-20 flex motion-safe:animate-float max-sm:scale-[0.82] ${plek} ${ver ? "scale-90 opacity-80 blur-[0.5px]" : ""}`}
            style={{ animationDuration: duur, animationDelay: vertraging, ["--tone" as string]: toon }}
          >
            <div className="rounded-[1.15rem] bg-[linear-gradient(140deg,rgb(255_255_255/0.9),rgb(255_255_255/0.25)_45%,rgb(var(--tone)/0.45))] p-px shadow-[0_22px_50px_-20px_rgba(15,20,60,0.45)] dark:bg-[linear-gradient(140deg,rgb(255_255_255/0.28),rgb(255_255_255/0.05)_45%,rgb(var(--tone)/0.55))] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85),0_0_40px_-18px_rgb(var(--tone)/0.7)]">
              <div className="flex items-center gap-3 rounded-[calc(1.15rem-1px)] bg-white/85 py-2.5 pl-2.5 pr-4 backdrop-blur-xl dark:bg-[#0a0b11]/80">
                <span className="accent-ink relative grid h-9 w-9 shrink-0 place-items-center rounded-xl">
                  <Icon className="h-4 w-4" strokeWidth={1.9} />
                  <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[rgb(var(--tone))] shadow-[0_0_10px_rgb(var(--tone)/0.9)] dark:border-[#0a0b11]" />
                </span>
                <span className="text-left">
                  <span className="block whitespace-nowrap text-[12px] font-semibold leading-tight text-neutral-900 dark:text-white">{titel}</span>
                  <span className="mt-0.5 block whitespace-nowrap text-[10.5px] leading-tight text-neutral-500 dark:text-white/55">{sub}</span>
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Middenstuk: een donkere glazen plaquette met een lichtrand die rondloopt,
            zilveren kop, kerncijfers en de kubus uit de hero. */}
        <div className="group/plaque absolute left-1/2 top-1/2 z-10 w-[min(92vw,470px)] -translate-x-1/2 -translate-y-1/2">
          <div className="border-aurora rounded-[1.75rem] p-px shadow-[0_40px_100px_-30px_rgba(5,8,20,0.75)]">
            <div className="relative overflow-hidden rounded-[calc(1.75rem-1px)] bg-[#07080c]/85 px-6 pb-6 pt-7 text-center text-white backdrop-blur-2xl sm:px-8">
              <div aria-hidden className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[120%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(255,255,255,0.14),transparent)]" />
              <div aria-hidden className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.07] to-transparent transition-transform duration-[1200ms] ease-premium group-hover/plaque:translate-x-full" />
              <RubikCube size={46} pose="front" shadow={false} className="absolute -right-3 -top-4 animate-float" />
              <p className="relative inline-flex items-center gap-2.5 text-white">
                <Wordmark className="text-[1.25rem]" />
                <span aria-hidden className="h-3.5 w-px bg-white/25" />
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
                  <Sparkles className="h-3 w-3" aria-hidden />
                  Premium webdesign
                </span>
              </p>
              <p className="relative mt-4 bg-gradient-to-b from-white via-white to-white/55 bg-clip-text text-[1.45rem] font-medium leading-[1.15] tracking-[-0.025em] text-transparent sm:text-[1.75rem]">
                Elk scherm ontworpen,
                <br />
                elk detail gebouwd
              </p>
              <dl className="relative mt-5 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03] py-3">
                {[
                  ["95+", "PageSpeed"],
                  ["100%", "Maatwerk"],
                  ["WCAG", "Toegankelijk"],
                ].map(([v, l]) => (
                  <div key={l} className="px-2">
                    <dt className="sr-only">{l}</dt>
                    <dd className="text-[1.05rem] font-medium tracking-[-0.01em] tabular-nums">{v}</dd>
                    <dd className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-white/50">{l}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 md:mt-12">
        <LazyShowcase />
      </div>
    </Section>
  );
}
