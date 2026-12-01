/**
 * components/site/home/ServiceMedia.tsx
 *
 * De dienstkaarten van de homepage. Geen foto's meer: elk beeld is een
 * levensechte interface in code (DienstVisuals), in de eigen kleur van de
 * dienst (`--tone`), met kleurwas en gloed. Gebruikt door de bewegende
 * galerij (ServiceGallery); de drie extra tegels daar (scan, aanvraag,
 * ervaringen) staan los hiervan.
 *
 * In beweging: het raster achter de interface schuift mee met het scrollen,
 * de interfaces leven (globals.css, "dienst-*"), er trekt af en toe een
 * glinstering over en een paar glazen labels zweven. Bij hover kantelt de
 * kaart (Tilt), volgt een lichtvlek de cursor en loopt er een lichtstraal in
 * de eigen kleur rond de rand (de Border Beam uit de bibliotheek).
 */

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, LineChart, Search, type LucideIcon } from "lucide-react";

import Tilt from "../Tilt";
import { DienstVisual } from "./DienstVisuals";
import { BorderBeam } from "@/components/bibliotheek/border-beam";
import { order } from "@/lib/motion";
import { SERVICES, type Service } from "@/lib/content";
import { cn } from "@/lib/utils";
import { dienstHref } from "@/lib/landing";

export type Chip = { icon: LucideIcon; text: string; pos: string; shift: string };
export type Media = { tone: string; label: string; chips: Chip[] };

/** Kleur (RGB) en zwevende labels per dienst; alleen labels waar de interface ruimte laat. */
export const MEDIA: Record<string, Media> = {
  webdesign: { tone: "99 102 241", label: "Design", chips: [] },
  development: { tone: "6 182 212", label: "Development", chips: [] },
  seo: {
    tone: "16 185 129",
    label: "Vindbaarheid",
    chips: [{ icon: Search, text: "Lokaal vindbaar", pos: "left-4 bottom-4", shift: "group-hover:-translate-y-1.5" }],
  },
  advertising: { tone: "245 158 11", label: "Advertising", chips: [] },
  branding: { tone: "217 70 239", label: "Merk", chips: [] },
  ai: { tone: "59 130 246", label: "Automatisering", chips: [] },
  social: { tone: "236 72 153", label: "Social", chips: [] },
  ecommerce: { tone: "249 115 22", label: "Verkoop", chips: [] },
  conversie: {
    tone: "20 184 166",
    label: "Groei",
    chips: [{ icon: LineChart, text: "A/B-tests · GA4", pos: "right-4 bottom-4", shift: "group-hover:-translate-y-1.5" }],
  },
};

/** Volgnummer van de dienst, "01" t/m "09". */
const nummer = (id: string) => String(SERVICES.findIndex((x) => x.id === id) + 1).padStart(2, "0");

export function ServiceCard({
  service: s,
  media,
  index,
  wide = false,
  tall = false,
  vul = false,
}: {
  service: Service;
  media: Media;
  index: number;
  wide?: boolean;
  tall?: boolean;
  /** Laatste kaart in een kolom: rekt mee tot de onderkant van de galerij. */
  vul?: boolean;
}) {
  return (
    <Tilt className={cn("reveal-item", wide && "md:col-span-2", vul && "flex-1")} style={order(index)} max={wide ? 3 : 6}>
      <Link
        href={dienstHref(s.id)}
        style={{ ["--tone" as string]: media.tone }}
        className={cn(
          "group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-2.5 shadow-card",
          "transition-[box-shadow,border-color,transform] duration-500 ease-premium",
          "hover:-translate-y-1.5 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_40px_90px_-34px_rgb(var(--tone)/0.65)]",
          wide && "lg:grid lg:grid-cols-[1fr_1.3fr] lg:items-stretch lg:gap-2",
        )}
      >
        {/* Kleurwas rond het beeld en lichtvlek op de cursor. */}
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_70%_at_50%_0%,rgb(var(--tone)/0.16),transparent_70%)] opacity-80 transition-opacity duration-700 group-hover:opacity-100 dark:bg-[radial-gradient(120%_70%_at_50%_0%,rgb(var(--tone)/0.14),transparent_70%)]" />
        <span aria-hidden className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-500 [background:radial-gradient(460px_circle_at_var(--mx,50%)_var(--my,50%),rgb(var(--tone)/0.12),transparent_45%)] group-hover:opacity-100" />
        {/* Lichtstraal in de eigen kleur rond de rand, alleen bij hover. */}
        <BorderBeam
          className="dienst-straal z-30 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          colorFrom={`rgb(${media.tone} / 0.25)`}
          colorTo={`rgb(${media.tone})`}
          size={110}
          duration={4.5}
          borderWidth={1.5}
        />

        <div className={cn("relative h-56 md:h-60", tall && "md:h-72", wide && "md:h-72 lg:order-2 lg:h-auto lg:min-h-[320px]")} style={{ ["--i" as string]: index }}>
          <DienstVisual id={s.id} />
          <Glint />
          {media.chips.map((c) => (
            <FloatChip key={c.text} chip={c} />
          ))}
        </div>

        {/* De tekst: nummer en label in de eigen kleur, titel, uitleg, wat erbij hoort en de weg verder. */}
        <div className="relative flex flex-1 flex-col px-4 pb-4 pt-5 md:px-5">
          <div className="flex items-start gap-3.5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-[rgb(var(--tone)/0.25)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.2),rgb(var(--tone)/0.06))] text-[rgb(var(--tone))] shadow-[0_10px_24px_-12px_rgb(var(--tone)/0.85),inset_0_1px_0_rgb(255_255_255/0.55)] transition-transform duration-500 ease-premium group-hover:-rotate-6 group-hover:scale-110 dark:shadow-[0_10px_24px_-12px_rgb(var(--tone)/0.85),inset_0_1px_0_rgb(255_255_255/0.08)]">
              <s.icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
            </span>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">
                <span className="tabular-nums text-[color:color-mix(in_srgb,rgb(var(--tone))_80%,black)] dark:text-[rgb(var(--tone))]">{nummer(s.id)}</span>
                <span aria-hidden className="h-px w-4 bg-line-strong transition-[width] duration-500 ease-premium group-hover:w-7 group-hover:bg-[rgb(var(--tone)/0.6)]" />
                <span className="truncate">{media.label}</span>
              </p>
              <h3 className="mt-1 text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-ink">{s.title}</h3>
            </div>
            <span
              aria-hidden
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink shadow-card transition-[background-color,color,border-color,box-shadow,transform] duration-500 ease-premium group-hover:-translate-y-0.5 group-hover:border-transparent group-hover:bg-[rgb(var(--tone))] group-hover:text-white group-hover:shadow-[0_12px_26px_-10px_rgb(var(--tone)/0.95)]"
            >
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 ease-premium group-hover:rotate-45" />
            </span>
          </div>

          <p className="mt-4 text-[13.5px] leading-relaxed text-ink-muted">{s.description}</p>

          <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
            {s.tags.map((t, i) => (
              <li
                key={t}
                style={{ transitionDelay: `${i * 70}ms` }}
                className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-ink-muted transition-colors duration-500 group-hover:text-ink"
              >
                <span className="grid h-4 w-4 place-items-center rounded-full bg-[rgb(var(--tone)/0.14)] text-[rgb(var(--tone))] transition-transform duration-500 ease-premium group-hover:scale-110">
                  <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-6">
            <div aria-hidden className="h-px bg-[linear-gradient(90deg,rgb(var(--tone)/0.5),hsl(var(--border))_45%,transparent)]" />
            <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors duration-300 group-hover:text-[color:color-mix(in_srgb,rgb(var(--tone))_80%,black)] dark:group-hover:text-[rgb(var(--tone))]">
              <span className="relative">
                Ontdek meer
                <span aria-hidden className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[rgb(var(--tone))] transition-transform duration-500 ease-premium group-hover:scale-x-100" />
              </span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </span>
          </div>
        </div>
      </Link>
    </Tilt>
  );
}

/** Zwevend glazen label boven het beeld; zweeft zelf ook een beetje. */
function FloatChip({ chip, className }: { chip: Chip; className?: string }) {
  return (
    <span className={cn("absolute z-10 transition-transform duration-700 ease-premium", chip.pos, chip.shift, className)}>
      <span className="dienst-zweef inline-flex items-center gap-2 rounded-xl border border-white/50 bg-white/80 px-3 py-2 text-[11px] font-semibold text-neutral-900 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.45)] backdrop-blur-md dark:border-white/10 dark:bg-neutral-950/70 dark:text-white">
        <span className="grid h-6 w-6 place-items-center rounded-lg bg-[rgb(var(--tone)/0.15)] text-[rgb(var(--tone))]">
          <chip.icon className="h-3.5 w-3.5" strokeWidth={2} aria-hidden />
        </span>
        {chip.text}
      </span>
    </span>
  );
}

/** Af en toe een glinstering over het beeld. */
function Glint() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-[5] overflow-hidden rounded-[1.35rem]">
      <span className="dienst-glint absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.32),transparent)] opacity-0 mix-blend-overlay dark:bg-[linear-gradient(100deg,transparent,rgb(255_255_255/0.14),transparent)] dark:mix-blend-normal" />
    </span>
  );
}
