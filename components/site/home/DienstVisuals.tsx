"use client";

/**
 * components/site/home/DienstVisuals.tsx
 *
 * De beelden van de negen dienstkaarten op de homepage: geen foto's meer,
 * maar levensechte interfaces in code, zoals de voorbeelden in de
 * componentenbibliotheek. Elk in de kleur van de dienst (`--tone`), scherp op
 * elke maat, in licht en donker, en in beweging (de `dienst-*`-animaties in
 * globals.css; niets bij "beweging verminderen"). Puur decoratie: de kaart
 * zelf vertelt wat de dienst is.
 *
 *  - webdesign:   browser met een echte site, selectiekader en cursor, plus telefoon;
 *  - development: editor die typt, terminal die bouwt en een prestatiemeter;
 *  - seo:         zoekresultaten waarin de klant naar #1 klimt, en het verkeer;
 *  - advertising: campagnedashboard met groeiende staven en een advertentie;
 *  - branding:    logo, kleurenpalet, typografie en een visitekaartje;
 *  - ai:          een chat die zich afspeelt en een automatisering die loopt;
 *  - social:      een post met likes, bereik per kanaal en een melding;
 *  - ecommerce:   productpagina met klik, teller, omzet en een bestelling;
 *  - conversie:   A/B-test met winnaar, heatmap en funnel.
 */

import * as React from "react";
import Image from "next/image";
import {
  Bell,
  Bot,
  Check,
  Database,
  Heart,
  Lock,
  MessageCircle,
  MousePointer2,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  TrendingUp,
  UserPlus,
  type LucideIcon,
} from "lucide-react";

import { NumberTicker } from "@/components/bibliotheek/number-ticker";
import { Typewriter } from "@/components/bibliotheek/typewriter";
import { cn } from "@/lib/utils";

/* ── Bouwstenen ─────────────────────────────────────────────────────────── */

/** De ondergrond: kleurwas in de toon van de dienst en een raster dat meebeweegt met scrollen. */
function Vlak({ children }: { children: React.ReactNode }) {
  return (
    <div aria-hidden className="relative h-full overflow-hidden rounded-[1.35rem] bg-[#f2f3f7] dark:bg-[#0b0c10]">
      <div className="dienst-diepte absolute inset-x-0 -inset-y-[8%]">
        <div className="absolute inset-0 bg-[radial-gradient(110%_85%_at_0%_0%,rgb(var(--tone)/0.32),transparent_62%),radial-gradient(80%_70%_at_100%_100%,rgb(var(--tone)/0.2),transparent_65%)] dark:bg-[radial-gradient(110%_85%_at_0%_0%,rgb(var(--tone)/0.28),transparent_62%),radial-gradient(80%_70%_at_100%_100%,rgb(var(--tone)/0.16),transparent_65%)]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
      </div>
      {children}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-black/[0.05] dark:ring-white/[0.08]" />
    </div>
  );
}

/** Een venster of paneel van een app. */
function Paneel({ className, donker = false, style, children }: { className?: string; donker?: boolean; style?: React.CSSProperties; children: React.ReactNode }) {
  return (
    <div
      style={style}
      className={cn(
        "absolute overflow-hidden rounded-xl border shadow-[0_22px_44px_-22px_rgb(15_18_40/0.5)]",
        donker ? "border-white/10 bg-[#0e0f14] text-white" : "border-black/[0.07] bg-white text-neutral-900 dark:border-white/[0.09] dark:bg-[#15161c] dark:text-white",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** Een tekstregel als grijze balk. */
const Lijn = ({ className }: { className?: string }) => <span className={cn("block h-[5px] rounded-full bg-neutral-900/[0.08] dark:bg-white/[0.09]", className)} />;

/** Klein label in kapitalen. */
const Klein = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <span className={cn("text-[6.5px] font-semibold uppercase tracking-[0.16em] text-neutral-400 dark:text-white/40", className)}>{children}</span>
);

/** De drie stippen van een venster. */
const Stippen = () => (
  <span className="flex gap-[3px]">
    {["#ff5f57", "#febc2e", "#28c840"].map((k) => (
      <span key={k} className="h-[5px] w-[5px] rounded-full" style={{ background: k }} />
    ))}
  </span>
);

/** Icoon in een tegeltje in de toonkleur. */
function Tegel({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-[5px] bg-[rgb(var(--tone)/0.14)] text-[rgb(var(--tone))]", className)}>
      <Icon className="h-2.5 w-2.5" strokeWidth={2.4} />
    </span>
  );
}

/**
 * Een echte foto in de interface (next/image: klein, scherp en pas geladen
 * als hij in beeld komt). Alleen de mooiste beelden die bij de dienst passen.
 */
function Foto({ src, className, positie, sizes = "240px" }: { src: string; className?: string; positie?: string; sizes?: string }) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <Image src={src} alt="" fill sizes={sizes} className={cn("object-cover", positie)} />
    </span>
  );
}

/** Een cursor die op een knop klikt (dienst-cursor/dienst-klik lopen samen). */
const Cursor = ({ className }: { className?: string }) => (
  <MousePointer2
    className={cn("dienst-cursor absolute h-3.5 w-3.5 fill-white text-neutral-900 opacity-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]", className)}
    strokeWidth={1.6}
  />
);

/* ── Webdesign ──────────────────────────────────────────────────────────── */

function Webdesign() {
  return (
    <Vlak>
      <Paneel className="left-[4%] top-[6%] w-[86%] transition-transform duration-700 ease-premium group-hover:-translate-y-1.5 group-hover:-rotate-[0.5deg]">
        <div className="flex items-center gap-2 border-b border-black/[0.06] bg-neutral-50 px-2.5 py-1.5 dark:border-white/[0.07] dark:bg-white/[0.03]">
          <Stippen />
          <span className="mx-auto flex items-center gap-1 rounded-md bg-black/[0.045] px-2 py-[2px] text-[7px] text-neutral-500 dark:bg-white/[0.07] dark:text-white/50">
            <Lock className="h-2 w-2" strokeWidth={2.4} />
            villanoord.nl
          </span>
        </div>
        <div className="grid grid-cols-[1.1fr_1fr] gap-2.5 p-2.5">
          <div className="col-span-2 flex items-center justify-between">
            <span className="text-[8.5px] font-bold italic tracking-tight">Villa Noord</span>
            <span className="flex gap-2 text-[6.5px] font-medium text-neutral-500 dark:text-white/50">
              <span>Aanbod</span>
              <span>Over ons</span>
              <span>Contact</span>
            </span>
          </div>
          <div className="relative">
            <Klein className="text-[rgb(var(--tone))] dark:text-[rgb(var(--tone))]">Nieuw aanbod</Klein>
            <div className="relative mt-1 inline-block">
              <p className="text-[14px] font-semibold leading-[1.05] tracking-[-0.02em]">
                Wonen met
                <br />
                uitzicht
              </p>
              {/* Selectiekader zoals in een ontwerptool. */}
              <span className="dienst-selectie absolute -inset-1 rounded-[3px] border border-[rgb(var(--tone))]">
                {["-left-[3px] -top-[3px]", "-right-[3px] -top-[3px]", "-bottom-[3px] -left-[3px]", "-bottom-[3px] -right-[3px]"].map((p) => (
                  <span key={p} className={cn("absolute h-[5px] w-[5px] rounded-[1px] border border-[rgb(var(--tone))] bg-white", p)} />
                ))}
                <span className="absolute -top-3.5 right-0 whitespace-nowrap rounded-sm bg-[rgb(var(--tone))] px-1 py-px text-[5.5px] font-semibold text-white">H1 · 32 px</span>
              </span>
            </div>
            <Lijn className="mt-2 w-[88%]" />
            <Lijn className="mt-1 w-[64%]" />
            <span className="relative mt-2.5 inline-block">
              <span className="dienst-klik inline-block rounded-full bg-neutral-900 px-2.5 py-[5px] text-[7px] font-semibold text-white dark:bg-white dark:text-neutral-900">
                Bekijk aanbod
              </span>
              <Cursor className="left-[60%] top-[50%]" />
            </span>
          </div>
          <div className="relative min-h-[64px] overflow-hidden rounded-lg shadow-[0_10px_24px_-14px_rgb(0_0_0/0.6)]">
            <Foto src="/images/grid-4.png" className="absolute inset-0" positie="object-[60%_50%]" sizes="180px" />
            <span className="absolute bottom-1 left-1 rounded bg-white/85 px-1 py-px text-[5.5px] font-semibold text-neutral-900 backdrop-blur">Villa · Velsen</span>
          </div>
          <div className="col-span-2 grid grid-cols-3 gap-1.5">
            {[
              { prijs: "€ 695.000", src: "/images/grid-2.png" },
              { prijs: "€ 549.000", src: "/images/grid-3.png" },
              { prijs: "€ 1.150.000", src: "/images/resp-1.png" },
            ].map((h) => (
              <div key={h.prijs} className="overflow-hidden rounded-md border border-black/[0.06] dark:border-white/[0.07]">
                <Foto src={h.src} className="h-7 w-full" sizes="90px" />
                <div className="p-1">
                  <Lijn className="w-[80%]" />
                  <span className="mt-1 block text-[6.5px] font-semibold">{h.prijs}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Paneel>

      {/* Telefoon: dezelfde site, die rustig scrolt. */}
      <div className="absolute -bottom-[10%] right-[4%] w-[26%] min-w-[78px] max-w-[118px] rounded-[1.05rem] border-[4px] border-neutral-900 bg-neutral-900 shadow-[0_26px_50px_-18px_rgb(15_15_40/0.7)] transition-transform duration-700 ease-premium group-hover:-translate-y-3 group-hover:rotate-[1.5deg] dark:border-neutral-700">
        <div className="relative aspect-[9/18] overflow-hidden rounded-[0.75rem] bg-white dark:bg-[#121318]">
          <span className="absolute left-1/2 top-1 z-10 h-[5px] w-[32%] -translate-x-1/2 rounded-full bg-neutral-900" />
          <div className="dienst-telefoon absolute inset-x-0 top-0 px-1.5 pt-3">
            <span className="text-[6.5px] font-bold italic">Villa Noord</span>
            <Foto src="/images/grid-4.png" className="mt-1.5 aspect-[4/3] w-full rounded-md" positie="object-[62%_50%]" sizes="110px" />
            <p className="mt-1.5 text-[8px] font-semibold leading-tight">Wonen met uitzicht</p>
            <Lijn className="mt-1 w-[85%]" />
            <Lijn className="mt-[3px] w-[60%]" />
            <span className="mt-1.5 inline-block rounded-full bg-neutral-900 px-1.5 py-[2px] text-[5.5px] font-semibold text-white dark:bg-white dark:text-neutral-900">
              Bekijk aanbod
            </span>
            {[
              { prijs: "€ 695.000", src: "/images/grid-2.png" },
              { prijs: "€ 549.000", src: "/images/grid-3.png" },
            ].map((h) => (
              <div key={h.prijs} className="mt-1.5 overflow-hidden rounded-md border border-black/[0.06] dark:border-white/[0.07]">
                <Foto src={h.src} className="h-8 w-full" sizes="110px" />
                <span className="block px-1 py-[3px] text-[6px] font-semibold">{h.prijs}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Vlak>
  );
}

/* ── Development ────────────────────────────────────────────────────────── */

type Token = [string, string?];
const K = (t: string): Token => [t, "#c792ea"];
const F = (t: string): Token => [t, "#82aaff"];
const S = (t: string): Token => [t, "#c3e88d"];
const T = (t: string): Token => [t, "#f78c6c"];
const P = (t: string): Token => [t];

const CODE: Token[][] = [
  [K("import"), P(" { "), F("getProducts"), P(" } "), K("from"), P(" "), S('"@/lib/shop"'), P(";")],
  [],
  [K("export default async function "), F("Page"), P("() {")],
  [P("  "), K("const "), P("items = "), K("await "), F("getProducts"), P("();")],
];

function Development() {
  return (
    <Vlak>
      <Paneel donker className="left-[5%] top-[8%] w-[64%] transition-transform duration-700 ease-premium group-hover:-translate-y-1">
        <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5">
          <Stippen />
          <span className="ml-1 rounded bg-white/[0.08] px-1.5 py-[1px] font-mono text-[6.5px] text-white/75">page.tsx</span>
          <span className="font-mono text-[6.5px] text-white/35">shop.ts</span>
        </div>
        <div className="space-y-[3px] px-2.5 py-2 font-mono text-[6.8px] leading-[1.5]">
          {CODE.map((regel, i) => (
            <div key={i} className="flex gap-2 whitespace-pre">
              <span className="w-2 shrink-0 text-right text-white/25">{i + 1}</span>
              <span>
                {regel.map(([t, k], j) => (
                  <span key={j} style={k ? { color: k } : undefined} className={k ? undefined : "text-white/85"}>
                    {t}
                  </span>
                ))}
              </span>
            </div>
          ))}
          {/* Deze regel wordt steeds opnieuw getypt. */}
          <div className="flex gap-2 rounded bg-white/[0.05]">
            <span className="w-2 shrink-0 text-right text-white/25">5</span>
            <span className="dienst-typen inline-block overflow-hidden whitespace-pre border-r border-[#82aaff] text-white/85">
              {"  "}
              <span style={{ color: "#c792ea" }}>return</span> {"<"}
              <span style={{ color: "#f78c6c" }}>Grid</span> items={"{"}items{"}"} {"/>"};
            </span>
          </div>
          <div className="flex gap-2">
            <span className="w-2 shrink-0 text-right text-white/25">6</span>
            <span className="text-white/85">{"}"}</span>
          </div>
        </div>
      </Paneel>

      {/* Terminal: bouwen en live. */}
      <Paneel donker className="bottom-[7%] left-[13%] w-[56%] px-2.5 py-2 font-mono text-[6.5px] leading-[1.7]">
        <p className="text-white/55">
          <span className="text-emerald-400">$</span> npm run build
        </p>
        <p className="dienst-regel-1 text-emerald-400">✓ Compiled in 1,2 s</p>
        <p className="dienst-regel-2 text-white/80">
          <span className="text-emerald-400">✓</span> Live op <span className="text-[#82aaff]">villanoord.nl</span>
        </p>
      </Paneel>

      {/* Prestatiemeter */}
      <Paneel className="right-[5%] top-[14%] w-[30%] px-2 py-2.5 text-center">
        <div className="relative mx-auto h-12 w-12">
          <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="currentColor" strokeOpacity="0.1" strokeWidth="3" />
            <circle cx="18" cy="18" r="15.5" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" pathLength={100} strokeDasharray="100" strokeDashoffset={2} className="dienst-ring" />
          </svg>
          <span className="absolute inset-0 grid place-items-center text-[12px] font-semibold text-emerald-500">98</span>
        </div>
        <Klein className="mt-1.5 block">Performance</Klein>
        <div className="mt-1.5 grid grid-cols-2 gap-1 text-[6.5px]">
          <span className="rounded bg-emerald-500/10 py-[2px] font-semibold text-emerald-600 dark:text-emerald-400">LCP 0,8 s</span>
          <span className="rounded bg-emerald-500/10 py-[2px] font-semibold text-emerald-600 dark:text-emerald-400">CLS 0</span>
        </div>
      </Paneel>
    </Vlak>
  );
}

/* ── SEO ────────────────────────────────────────────────────────────────── */

function Resultaat({ domein, titel, eigen = false, className }: { domein: string; titel?: string; eigen?: boolean; className?: string }) {
  return (
    <div className={cn("absolute inset-x-0 top-0 h-1/3 px-2 py-[3px]", className)}>
      <div
        className={cn(
          "flex h-full items-center gap-1.5 rounded-lg border px-1.5",
          eigen
            ? "border-[rgb(var(--tone)/0.45)] bg-[rgb(var(--tone)/0.07)] shadow-[0_10px_22px_-14px_rgb(var(--tone)/0.9)]"
            : "border-transparent",
        )}
      >
        <span className={cn("grid h-4 w-4 shrink-0 place-items-center rounded-full text-[6px] font-bold", eigen ? "bg-[rgb(var(--tone))] text-white" : "bg-neutral-200 text-neutral-500 dark:bg-white/10 dark:text-white/50")}>
          {domein.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[6px] text-neutral-500 dark:text-white/45">{domein}</p>
          {titel ? <p className="truncate text-[7.5px] font-semibold text-[#1a3fbf] dark:text-[#93b4ff]">{titel}</p> : <Lijn className="mt-[3px] w-[85%]" />}
        </div>
        {eigen && (
          <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[rgb(var(--tone))] px-1.5 py-[1px] text-[6.5px] font-bold text-white">
            <TrendingUp className="h-2 w-2" strokeWidth={3} />
            #1
          </span>
        )}
      </div>
    </div>
  );
}

function Seo() {
  return (
    <Vlak>
      <Paneel className="left-[5%] top-[8%] w-[70%] p-2 transition-transform duration-700 ease-premium group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 rounded-full border border-black/[0.08] px-2 py-1 shadow-[0_4px_12px_-8px_rgb(0_0_0/0.3)] dark:border-white/10">
          <Search className="h-2.5 w-2.5 shrink-0 text-neutral-400" strokeWidth={2.6} />
          <Typewriter words={["webdesign bureau velsen", "website laten maken velsen"]} pause={2600} className="text-[7.5px] text-neutral-700 dark:text-white/80" />
        </div>
        <div className="relative mt-1.5 h-[84px]">
          {/* De klant klimt van plek drie naar plek één; de rest schuift op. */}
          <Resultaat domein="reactly.nl › webdesign" titel="Webdesign bureau in Velsen | Reactly" eigen className="dienst-rank-eigen z-10" />
          <Resultaat domein="bureau-noord.nl" className="dienst-rank-een top-1/3" />
          <Resultaat domein="webstudio-ijmond.nl" className="dienst-rank-twee top-2/3" />
        </div>
      </Paneel>

      <Paneel className="bottom-[8%] right-[5%] w-[44%] p-2">
        <div className="flex items-center justify-between">
          <Klein>Organisch verkeer</Klein>
          <span className="rounded-full bg-emerald-500/12 px-1.5 py-[1px] text-[6.5px] font-bold text-emerald-600 dark:text-emerald-400">+148%</span>
        </div>
        <svg viewBox="0 0 100 34" className="mt-1 h-9 w-full overflow-visible">
          <path d="M0 30 C12 29 18 27 28 25 S46 22 56 17 S76 10 86 6 L100 3 V34 H0Z" fill="rgb(var(--tone) / 0.12)" />
          <path d="M0 30 C12 29 18 27 28 25 S46 22 56 17 S76 10 86 6 L100 3" fill="none" stroke="rgb(var(--tone))" strokeWidth="1.6" strokeLinecap="round" pathLength={100} strokeDasharray="100" className="dienst-lijn" />
        </svg>
      </Paneel>
    </Vlak>
  );
}

/* ── Google Ads & SEA ───────────────────────────────────────────────────── */

const STAVEN = [34, 42, 38, 51, 47, 58, 55, 64, 61, 72, 69, 80, 77, 92];

function Advertising() {
  return (
    <Vlak>
      <Paneel className="left-[5%] top-[8%] w-[74%] p-2.5 transition-transform duration-700 ease-premium group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold">Campagnes</span>
          <span className="rounded-full border border-black/[0.08] px-1.5 py-[1px] text-[6px] text-neutral-500 dark:border-white/10 dark:text-white/50">Laatste 30 dagen</span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {[
            { label: "Conversies", waarde: <NumberTicker value={1284} duration={1800} /> },
            { label: "ROAS", waarde: "4,8×" },
            { label: "Per lead", waarde: "€ 12,40" },
          ].map((k) => (
            <div key={k.label} className="rounded-lg bg-neutral-900/[0.03] px-1.5 py-1 dark:bg-white/[0.04]">
              <Klein>{k.label}</Klein>
              <p className="mt-0.5 text-[10.5px] font-semibold tracking-tight">{k.waarde}</p>
              <p className="text-[6px] font-semibold text-emerald-600 dark:text-emerald-400">↑ 12%</p>
            </div>
          ))}
        </div>
        <div className="relative mt-2 flex h-11 items-end gap-[3px]">
          {STAVEN.map((h, i) => (
            <span
              key={i}
              className={cn(
                "dienst-staaf flex-1 origin-bottom rounded-t-[2px]",
                i === STAVEN.length - 1 ? "bg-[rgb(var(--tone))] shadow-[0_0_12px_rgb(var(--tone)/0.6)]" : "bg-[rgb(var(--tone)/0.28)]",
              )}
              style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }}
            />
          ))}
          <span className="dienst-tip absolute -top-3 right-0 rounded-md bg-neutral-900 px-1.5 py-[2px] text-[6px] font-semibold text-white shadow-lg dark:bg-white dark:text-neutral-900">
            € 3.420
          </span>
        </div>
      </Paneel>

      {/* De advertentie zelf. */}
      <Paneel className="dienst-zweef bottom-[8%] right-[4%] flex w-[52%] gap-1.5 p-1.5" style={{ ["--i" as string]: 2 }}>
        <Foto src="/images/grid-4.png" className="h-[46px] w-[46px] shrink-0 rounded-md" positie="object-[62%_50%]" sizes="60px" />
        <div className="min-w-0">
          <p className="truncate text-[6px] font-semibold text-neutral-900 dark:text-white">
            Gesponsord <span className="font-normal text-neutral-400">· villanoord.nl</span>
          </p>
          <p className="mt-0.5 text-[7.5px] font-semibold leading-tight text-[#1a3fbf] dark:text-[#93b4ff]">Wonen met uitzicht in Velsen</p>
          <div className="mt-1 flex gap-1">
            {["Aanbod", "Bezichtigen"].map((t) => (
              <span key={t} className="rounded-full border border-black/[0.08] px-1.5 py-[1px] text-[5.5px] text-neutral-600 dark:border-white/10 dark:text-white/60">
                {t}
              </span>
            ))}
          </div>
        </div>
      </Paneel>
    </Vlak>
  );
}

/* ── Branding ───────────────────────────────────────────────────────────── */

const PALET = [
  { kleur: "#4c1d95", hex: "#4C1D95" },
  { kleur: "#a21caf", hex: "#A21CAF" },
  { kleur: "#e879f9", hex: "#E879F9" },
  { kleur: "#fae8ff", hex: "#FAE8FF" },
];

function Branding() {
  const id = React.useId().replace(/:/g, "");
  return (
    <Vlak>
      {/* Beeldtaal: het portret, met het logo erop */}
      <Paneel className="bottom-[8%] left-[5%] top-[8%] w-[34%] transition-transform duration-700 ease-premium group-hover:-translate-y-1">
        <div className="dienst-adem absolute inset-0">
          <Foto src="/images/chinese.png" className="absolute inset-0" positie="object-[52%_28%]" sizes="170px" />
        </div>
        <span className="absolute inset-0 bg-gradient-to-t from-[#2e1065]/85 via-[#2e1065]/10 to-transparent" />
        <div className="absolute inset-x-2 bottom-2 flex items-center gap-1.5">
          <svg viewBox="0 0 40 40" className="h-5 w-5 shrink-0 drop-shadow-[0_6px_10px_rgb(0_0_0/0.4)]">
            <defs>
              <linearGradient id={`merk${id}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#e879f9" />
                <stop offset="1" stopColor="#6d28d9" />
              </linearGradient>
            </defs>
            <rect width="40" height="40" rx="11" fill={`url(#merk${id})`} />
            <path d="M13 28 V12 L27 28 V12" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[7.5px] font-semibold text-white">Studio Noord</p>
            <p className="text-[5.5px] font-semibold uppercase tracking-[0.18em] text-white/60">Beeldtaal</p>
          </div>
        </div>
      </Paneel>

      {/* Kleurenpalet dat golft */}
      <Paneel className="left-[43%] top-[8%] w-[52%] p-2">
        <Klein>Kleuren</Klein>
        <div className="mt-1.5 flex h-12 gap-1">
          {PALET.map((p, i) => (
            <div
              key={p.hex}
              className="dienst-swatch relative flex min-w-0 flex-1 items-end overflow-hidden rounded-md p-1 shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]"
              style={{ background: p.kleur, animationDelay: `${i * 0.45}s` }}
            >
              <span className={cn("truncate font-mono text-[5px] font-semibold", i === 3 ? "text-fuchsia-900" : "text-white/85")}>{p.hex}</span>
            </div>
          ))}
        </div>
      </Paneel>

      {/* Typografie */}
      <Paneel className="bottom-[8%] left-[43%] w-[52%] p-2">
        <div className="flex items-end gap-2">
          <span className="text-[22px] font-semibold leading-none tracking-[-0.03em]">Aa</span>
          <div className="pb-0.5">
            <p className="text-[7.5px] font-semibold">Poppins</p>
            <Klein className="text-[5.5px]">Semibold · Regular</Klein>
          </div>
        </div>
        <p className="mt-1 truncate text-[6.5px] text-neutral-500 dark:text-white/50">Rust, licht en ruimte. 0123456789</p>
      </Paneel>

      {/* Visitekaartje dat in 3D draait, over de rand van het portret. */}
      <div className="absolute bottom-[34%] left-[27%] w-[24%] [perspective:500px]">
        <div className="dienst-kaartje relative aspect-[1.7] rounded-lg bg-[linear-gradient(135deg,#6d28d9,#a21caf_60%,#e879f9)] p-1.5 text-white shadow-[0_16px_30px_-12px_rgb(109_40_217/0.7)]">
          <span className="block text-[6.5px] font-semibold">Studio Noord</span>
          <span className="mt-0.5 block h-[3px] w-[55%] rounded-full bg-white/40" />
          <span className="mt-[3px] block h-[3px] w-[40%] rounded-full bg-white/25" />
          <span className="absolute bottom-1.5 right-1.5 grid h-3 w-3 place-items-center rounded-[3px] bg-white/20 text-[5px] font-bold">N</span>
        </div>
      </div>
    </Vlak>
  );
}

/* ── AI & automatisering ────────────────────────────────────────────────── */

const FLOW: [LucideIcon, string][] = [
  [UserPlus, "Nieuwe lead"],
  [Sparkles, "AI kwalificeert"],
  [Database, "In je CRM"],
  [Send, "Offerte verstuurd"],
];

function Ai() {
  return (
    <Vlak>
      {/* De assistenten zelf, achter de interface. */}
      <div className="dienst-adem absolute inset-0">
        <Foto src="/images/8767b54c45dea940138c.png" className="absolute inset-0" positie="object-[55%_40%]" sizes="(min-width: 1024px) 400px, 85vw" />
      </div>
      <span className="absolute inset-0 bg-[linear-gradient(100deg,rgb(255_255_255/0.5),transparent_55%)] dark:bg-[linear-gradient(100deg,rgb(8_10_20/0.6),transparent_55%)]" />

      {/* De chat */}
      <Paneel className="left-[5%] top-[6%] flex h-[66%] w-[57%] flex-col bg-white/85 backdrop-blur-md transition-transform duration-700 ease-premium group-hover:-translate-y-1 dark:bg-[#15161c]/80 md:h-[72%] md:w-[60%]">
        <div className="flex items-center gap-1.5 border-b border-black/[0.06] px-2 py-1.5 dark:border-white/[0.07]">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-[rgb(var(--tone))] text-white shadow-[0_4px_10px_-4px_rgb(var(--tone)/0.8)]">
            <Bot className="h-3 w-3" strokeWidth={2.2} />
          </span>
          <div className="leading-tight">
            <p className="text-[7.5px] font-semibold">Reactly AI</p>
            <p className="flex items-center gap-1 text-[6px] text-emerald-600 dark:text-emerald-400">
              <span className="h-1 w-1 rounded-full bg-emerald-500" />
              online
            </p>
          </div>
        </div>
        <div className="relative flex-1 px-2 py-2">
          <div className="dienst-chat-typen absolute left-2 top-2 inline-flex items-center gap-[3px] rounded-xl rounded-tl-sm bg-neutral-100 px-2 py-1.5 opacity-0 dark:bg-white/[0.07]">
            {[0, 0.15, 0.3].map((d) => (
              <span key={d} className="dienst-stip h-1 w-1 rounded-full bg-[rgb(var(--tone))]" style={{ animationDelay: `${d}s` }} />
            ))}
          </div>
          <div className="dienst-chat-a max-w-[85%] origin-top-left rounded-xl rounded-tl-sm bg-neutral-100 px-2 py-1.5 text-[7px] leading-snug dark:bg-white/[0.07]">
            Hoi! Zal ik je helpen met een offerte voor je nieuwe website?
          </div>
          <div className="dienst-chat-b ml-auto mt-1.5 max-w-[80%] origin-bottom-right rounded-xl rounded-br-sm bg-[rgb(var(--tone))] px-2 py-1.5 text-[7px] font-medium leading-snug text-white shadow-[0_8px_18px_-8px_rgb(var(--tone)/0.8)]">
            Graag, en koppel hem meteen aan ons CRM
          </div>
        </div>
        <div className="m-1.5 flex items-center gap-1 rounded-full border border-black/[0.07] py-[3px] pl-2 pr-[3px] dark:border-white/10">
          <span className="flex-1 text-[6.5px] text-neutral-400">Typ een bericht…</span>
          <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[rgb(var(--tone))] text-white">
            <Send className="h-2 w-2" strokeWidth={2.6} />
          </span>
        </div>
      </Paneel>

      {/* De automatisering die erachter loopt */}
      <Paneel className="right-[4%] top-[10%] w-[36%] bg-white/85 p-2 backdrop-blur-md dark:bg-[#15161c]/80 md:w-[33%]">
        <Klein>Automatisering</Klein>
        <div className="mt-1.5">
          {FLOW.map(([Icon, label], i) => (
            <div key={label}>
              <div className="flex items-center gap-1.5 rounded-md border border-black/[0.06] px-1.5 py-1 dark:border-white/[0.07]">
                <Tegel icon={Icon} />
                <span className="min-w-0 text-[6.5px] font-medium leading-tight">{label}</span>
                {i === FLOW.length - 1 && <Check className="dienst-vink ml-auto h-2.5 w-2.5 shrink-0 text-emerald-500" strokeWidth={3} />}
              </div>
              {i < FLOW.length - 1 && (
                <div className="relative ml-[13px] h-2.5 w-px bg-[rgb(var(--tone)/0.3)]">
                  <span className="dienst-stroom absolute -left-[1.5px] top-0 h-1 w-1 rounded-full bg-[rgb(var(--tone))] shadow-[0_0_6px_rgb(var(--tone))]" style={{ animationDelay: `${i * 0.5}s` }} />
                </div>
              )}
            </div>
          ))}
        </div>
      </Paneel>

      <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/45 px-3 py-1.5 text-[10.5px] font-semibold text-white backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="animate-pulse-ring absolute inset-0 rounded-full bg-emerald-400" />
          <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        24/7 actief
      </span>
    </Vlak>
  );
}

/* ── Social advertising ─────────────────────────────────────────────────── */

const KANALEN = [
  { naam: "Meta", deel: 48 },
  { naam: "TikTok", deel: 31 },
  { naam: "LinkedIn", deel: 21 },
];

function Social() {
  return (
    <Vlak>
      {/* Telefoon met de post */}
      <div className="absolute left-[6%] top-[7%] w-[36%] max-w-[150px] rounded-[1.05rem] border-[4px] border-neutral-900 bg-neutral-900 shadow-[0_26px_50px_-18px_rgb(15_15_40/0.7)] transition-transform duration-700 ease-premium group-hover:-translate-y-2 group-hover:-rotate-[1.5deg] dark:border-neutral-700">
        <div className="overflow-hidden rounded-[0.75rem] bg-white dark:bg-[#121318]">
          <div className="flex items-center gap-1 px-1.5 py-1">
            <span className="h-3.5 w-3.5 rounded-full bg-[linear-gradient(135deg,#f472b6,#7c3aed)] p-[1px]">
              <span className="block h-full w-full rounded-full border border-white bg-[linear-gradient(135deg,#fbbf24,#ec4899)] dark:border-[#121318]" />
            </span>
            <div className="leading-none">
              <p className="text-[6px] font-semibold">villanoord</p>
              <p className="text-[5px] text-neutral-400">Gesponsord</p>
            </div>
          </div>
          <Foto src="/images/grid-3.png" className="aspect-square w-full" sizes="140px" />
          <div className="flex items-center gap-1.5 px-1.5 pt-1">
            <Heart className="dienst-hart h-2.5 w-2.5 fill-rose-500 text-rose-500" strokeWidth={2.4} />
            <MessageCircle className="h-2.5 w-2.5" strokeWidth={2.2} />
            <Send className="h-2.5 w-2.5" strokeWidth={2.2} />
          </div>
          <p className="px-1.5 pb-1.5 pt-0.5 text-[6px] font-semibold">
            <NumberTicker value={2481} duration={2400} /> vind-ik-leuks
          </p>
        </div>
      </div>

      {/* Bereik per kanaal */}
      <Paneel className="right-[5%] top-[9%] w-[50%] p-2 transition-transform duration-700 ease-premium group-hover:-translate-y-1">
        <Klein>Bereik deze maand</Klein>
        <p className="mt-0.5 text-[15px] font-semibold tracking-tight">
          <NumberTicker value={248} duration={2000} />K
        </p>
        <div className="mt-1.5 space-y-1">
          {KANALEN.map((k, i) => (
            <div key={k.naam} className="flex items-center gap-1.5">
              <span className="w-8 shrink-0 text-[6px] font-medium text-neutral-500 dark:text-white/55">{k.naam}</span>
              <span className="h-[5px] flex-1 overflow-hidden rounded-full bg-neutral-900/[0.06] dark:bg-white/[0.07]">
                <span className="dienst-breedte block h-full origin-left rounded-full bg-[rgb(var(--tone))]" style={{ width: `${k.deel * 1.8}%`, animationDelay: `${i * 0.2}s` }} />
              </span>
              <span className="w-5 shrink-0 text-right text-[6px] font-semibold">{k.deel}%</span>
            </div>
          ))}
        </div>
      </Paneel>

      {/* Melding */}
      <Paneel className="dienst-melding bottom-[9%] right-[7%] flex w-[46%] items-center gap-1.5 p-1.5">
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-[rgb(var(--tone))] text-white">
          <Bell className="h-2.5 w-2.5" strokeWidth={2.4} />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[7px] font-semibold">+38 nieuwe leads</p>
          <p className="truncate text-[5.5px] text-neutral-400">Campagne Voorjaar · zojuist</p>
        </div>
      </Paneel>
    </Vlak>
  );
}

/* ── E-commerce ─────────────────────────────────────────────────────────── */

function Ecommerce() {
  return (
    <Vlak>
      {/* Productpagina */}
      <Paneel className="left-[5%] top-[8%] w-[52%] p-2 transition-transform duration-700 ease-premium group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[7.5px] font-bold italic">Atelier</span>
          <span className="relative">
            <ShoppingBag className="h-3 w-3" strokeWidth={2.2} />
            <span className="absolute -right-1.5 -top-1.5 grid h-2.5 w-2.5 place-items-center rounded-full bg-[rgb(var(--tone))] text-[5px] font-bold text-white">
              <span className="dienst-teller-oud absolute">2</span>
              <span className="dienst-teller-nieuw absolute opacity-0">3</span>
            </span>
          </span>
        </div>
        <div className="relative mt-1.5 h-16 overflow-hidden rounded-lg">
          <div className="dienst-adem absolute inset-0">
            <Foto src="/images/resp-5.png" className="absolute inset-0" positie="object-[50%_55%]" sizes="180px" />
          </div>
          <span className="absolute left-1 top-1 rounded bg-white/90 px-1 py-px text-[5.5px] font-semibold text-neutral-900">Nieuw</span>
        </div>
        <div className="mt-1.5 flex items-end justify-between">
          <div>
            <p className="text-[7.5px] font-semibold">Terrarium Noord</p>
            <span className="flex">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} className="h-1.5 w-1.5 fill-amber-400 text-amber-400" />
              ))}
            </span>
          </div>
          <p className="text-[8.5px] font-semibold">€ 89</p>
        </div>
        <span className="relative mt-1.5 block">
          <span className="dienst-klik block rounded-md bg-neutral-900 py-[4px] text-center text-[6.5px] font-semibold text-white dark:bg-white dark:text-neutral-900">
            In winkelwagen
          </span>
          <Cursor className="left-[58%] top-[40%]" />
        </span>
      </Paneel>

      {/* Omzet */}
      <Paneel className="right-[4%] top-[12%] w-[38%] p-2">
        <div className="flex items-center justify-between">
          <Klein>Omzet vandaag</Klein>
          <span className="text-[6px] font-bold text-emerald-600 dark:text-emerald-400">+18%</span>
        </div>
        <p className="mt-0.5 text-[12px] font-semibold tracking-tight">
          € <NumberTicker value={4280} duration={2200} />
        </p>
        <svg viewBox="0 0 100 30" className="mt-1 h-7 w-full overflow-visible">
          <path d="M0 26 L14 22 L26 24 L40 16 L54 18 L68 10 L82 12 L100 4" fill="none" stroke="rgb(var(--tone))" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" pathLength={100} strokeDasharray="100" className="dienst-lijn" />
        </svg>
      </Paneel>

      {/* Bestelling binnen */}
      <Paneel className="dienst-toast bottom-[9%] right-[5%] flex w-[44%] items-center gap-1.5 p-1.5">
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-[7px] font-semibold">Bestelling geplaatst</p>
          <p className="truncate text-[5.5px] text-neutral-400">#1042 · € 89,00 · iDEAL</p>
        </div>
      </Paneel>
    </Vlak>
  );
}

/* ── CRO & analytics ────────────────────────────────────────────────────── */

const FUNNEL = [
  { stap: "Bezoek", deel: 100 },
  { stap: "Product", deel: 62 },
  { stap: "Checkout", deel: 28 },
  { stap: "Aankoop", deel: 9 },
];

function Conversie() {
  return (
    <Vlak>
      {/* A/B-test */}
      <Paneel className="left-[5%] top-[8%] w-[56%] p-2 transition-transform duration-700 ease-premium group-hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="text-[7.5px] font-semibold">A/B-test · Hero-knop</span>
          <span className="flex items-center gap-1 text-[6px] font-semibold text-emerald-600 dark:text-emerald-400">
            <span className="h-1 w-1 animate-pulse rounded-full bg-emerald-500" />
            Live
          </span>
        </div>
        <div className="mt-1.5 space-y-1.5">
          {[
            { naam: "A", tekst: "Neem contact op", deel: 3.1, breed: 46 },
            { naam: "B", tekst: "Plan je gratis gesprek", deel: 4.7, breed: 70, winnaar: true },
          ].map((v, i) => (
            <div key={v.naam}>
              <div className="flex items-center justify-between text-[6px]">
                <span className="truncate text-neutral-500 dark:text-white/55">
                  <b className="font-semibold text-neutral-900 dark:text-white">{v.naam}</b> · {v.tekst}
                </span>
                <span className="font-semibold">{v.deel.toLocaleString("nl-NL")}%</span>
              </div>
              <span className="mt-[3px] block h-[6px] overflow-hidden rounded-full bg-neutral-900/[0.06] dark:bg-white/[0.07]">
                <span
                  className={cn("dienst-breedte block h-full origin-left rounded-full", v.winnaar ? "bg-[rgb(var(--tone))]" : "bg-neutral-400/60")}
                  style={{ width: `${v.breed}%`, animationDelay: `${i * 0.25}s` }}
                />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[5.5px] text-neutral-400">12.480 bezoekers · 98% zeker</span>
          <span className="dienst-winnaar rounded-full bg-[rgb(var(--tone))] px-1.5 py-[1px] text-[5.5px] font-bold text-white">B wint</span>
        </div>
      </Paneel>

      {/* Heatmap */}
      <Paneel className="right-[4%] top-[10%] w-[35%] p-1.5">
        <Klein className="text-[5.5px]">Heatmap</Klein>
        <div className="relative mt-1 h-[74px] overflow-hidden rounded-md border border-black/[0.06] p-1.5 dark:border-white/[0.07]">
          <Foto src="/images/grid-4.png" className="h-7 w-full rounded-sm" positie="object-[62%_50%]" sizes="120px" />
          <span className="mt-1.5 block h-[6px] w-[80%] rounded-sm bg-neutral-900/[0.12] dark:bg-white/[0.14]" />
          <span className="mt-1.5 block h-2.5 w-[48%] rounded-full bg-neutral-900/80 dark:bg-white/80" />
          <div className="mt-2 grid grid-cols-3 gap-1">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-3 rounded-sm bg-neutral-900/[0.06] dark:bg-white/[0.07]" />
            ))}
          </div>
          {[
            { left: "26%", top: "58%", maat: 34, d: "0s" },
            { left: "62%", top: "22%", maat: 22, d: "0.8s" },
            { left: "18%", top: "18%", maat: 18, d: "1.6s" },
          ].map((h) => (
            <span
              key={h.left}
              className="dienst-hitte absolute -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-multiply dark:mix-blend-screen"
              style={{
                left: h.left,
                top: h.top,
                width: h.maat,
                height: h.maat,
                background: "radial-gradient(circle, rgb(239 68 68 / 0.85), rgb(250 204 21 / 0.55) 45%, rgb(34 197 94 / 0.25) 70%, transparent 72%)",
                animationDelay: h.d,
              }}
            />
          ))}
        </div>
      </Paneel>

      {/* Funnel */}
      <Paneel className="bottom-[8%] left-[9%] w-[50%] p-2">
        <Klein>Funnel</Klein>
        <div className="mt-1 space-y-[3px]">
          {FUNNEL.map((f, i) => (
            <div key={f.stap} className="flex items-center gap-1.5">
              <span className="w-8 shrink-0 text-[5.5px] text-neutral-500 dark:text-white/55">{f.stap}</span>
              <span className="h-[5px] flex-1">
                <span
                  className="dienst-breedte block h-full origin-left rounded-full bg-[rgb(var(--tone))]"
                  style={{ width: `${f.deel}%`, opacity: 1 - i * 0.18, animationDelay: `${0.3 + i * 0.15}s` }}
                />
              </span>
              <span className="w-4 shrink-0 text-right text-[5.5px] font-semibold">{f.deel}%</span>
            </div>
          ))}
        </div>
      </Paneel>
    </Vlak>
  );
}

/* ── Per dienst ─────────────────────────────────────────────────────────── */

const VISUALS: Record<string, React.ComponentType> = {
  webdesign: Webdesign,
  development: Development,
  seo: Seo,
  advertising: Advertising,
  branding: Branding,
  ai: Ai,
  social: Social,
  ecommerce: Ecommerce,
  conversie: Conversie,
};

export function DienstVisual({ id }: { id: string }) {
  const Visual = VISUALS[id];
  return Visual ? <Visual /> : <Vlak>{null}</Vlak>;
}
