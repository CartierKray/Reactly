"use client";

/**
 * components/site/Pricing.tsx
 *
 * De prijzenpagina in drie delen:
 *
 *  - PricingTiers: vier websitepakketten, van Start (€ 499) tot AI & maatwerk.
 *    Het middelste (Groei) is het aanbevolen pakket; elk pakket laat zien welk
 *    AI-onderdeel erin zit of erbij kan (upsell).
 *  - PackageBuilder: stel zelf je pakket samen met AI-uitbreidingen, extra's
 *    en onderhoud (cross-sell), met een live totaal. Eén klik opent de
 *    aanvraag als venster, met je samenstelling al ingevuld.
 *  - WebsiteScan: gratis website-scan voor wie nog niet klaar is voor een
 *    offerte, zodat ook die bezoekers hun gegevens achterlaten.
 *
 * Er staat niets standaard aangevinkt: de bezoeker kiest zelf.
 */

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Gauge,
  Layers,
  Loader2,
  MapPin,
  Palette,
  PenLine,
  Plus,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Wand2,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { RubikCube } from "./RubikCube";
import { useOfferte } from "./offerte/OfferteProvider";
import { SwipeDots } from "./SwipeDots";
import { track } from "@/lib/analytics";
import { ADDONS, CARE_PLAN, WEBSITE_TIERS, euro, type Addon, type Tier, type TierId } from "@/lib/content";
import { submitLead, toFieldErrorMap } from "@/lib/leads/client";
import { offerteHref } from "@/lib/offerte";
import { cn } from "@/lib/utils";

/* ── Pakketten ─────────────────────────────────────────────────────────── */

export function PricingTiers() {
  React.useEffect(() => track("view_pricing", { content_name: "Websitepakketten" }), []);
  return (
    <>
      <div className="swipe-row grid items-stretch gap-4 pt-4 md:grid-cols-2 md:pt-0 xl:grid-cols-4" style={{ ["--swipe-w" as string]: "86%" }}>
        {WEBSITE_TIERS.map((t) => (
          <TierCard key={t.id} tier={t} />
        ))}
      </div>
      <SwipeDots />
    </>
  );
}

function TierCard({ tier: t }: { tier: Tier }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-[1.6rem] p-6",
        t.highlight ? "deep noise isolate border border-white/10 bg-page text-white shadow-[0_40px_90px_-40px_rgba(8,10,18,0.8)] xl:-my-3 xl:py-9" : "card glow-hover",
      )}
    >
      {t.highlight && (
        <>
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[1.6rem]">
            <div className="absolute -right-16 -top-20 h-64 w-64 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
            <div className="absolute -bottom-24 -left-10 h-56 w-56 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
          </div>
          <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0a0b10] shadow-[0_8px_20px_-8px_rgba(0,0,0,0.5)]">
            <Star className="h-3 w-3 fill-current" aria-hidden />
            Meest gekozen
          </span>
        </>
      )}
      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">{t.tagline}</p>
      <h3 className="mt-2 text-[1.35rem] font-medium tracking-[-0.02em] text-ink">{t.name}</h3>
      <p className="mt-1.5 min-h-[2.8em] text-[13px] leading-relaxed text-ink-muted">{t.summary}</p>

      <p className="mt-5 flex items-baseline gap-2">
        <span className="text-[2.3rem] font-medium leading-none tracking-[-0.03em] text-ink">{t.price ? euro(t.price) : "Op maat"}</span>
        {t.price && <span className="text-[11.5px] text-ink-subtle">eenmalig</span>}
      </p>
      <p className="mt-1.5 text-[11px] text-ink-subtle">{t.price ? "Excl. btw" : "Voorstel met prijs binnen 24 uur"}</p>

      <div
        className={cn(
          "mt-5 flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-[12px] leading-snug",
          t.highlight ? "border-white/12 bg-white/[0.05]" : "border-line bg-surface-sunken/60",
        )}
      >
        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" aria-hidden />
        <span className="min-w-0 flex-1 text-ink">{t.ai.label}</span>
        <span
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.12em]",
            t.ai.included ? "accent-ink" : "border border-line-strong text-ink-muted",
          )}
        >
          {t.ai.included ? "Inbegrepen" : "Optie"}
        </span>
      </div>

      <ul className="mt-5 flex-1 space-y-2.5">
        {t.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-[13px] text-ink">
            <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ink/[0.08] text-ink dark:bg-brand/15 dark:text-brand-fg">
              <Check className="h-2.5 w-2.5" strokeWidth={3.2} aria-hidden />
            </span>
            {f}
          </li>
        ))}
      </ul>

      <Link
        href={offerteHref({ pakket: t.name, services: t.services })}
        data-bron={`Prijzen: ${t.name}`}
        className={cn("btn group mt-7 w-full", t.highlight ? "btn-primary" : "btn-outline")}
      >
        {t.price ? `Kies ${t.name}` : "Vraag een voorstel aan"}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </Link>
      <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-ink-subtle">
        <Clock className="h-3.5 w-3.5" aria-hidden />
        {t.delivery}
      </p>
    </article>
  );
}

/* ── Pakketsamensteller ────────────────────────────────────────────────── */

/**
 * Kleur en icoon per keuze, net als in het aanvraagformulier. Elke optie heeft
 * een eigen toon (`--tone`, als "r g b") voor het icoonrondje, de rand en de
 * gloed bij hover en keuze, en voor de regels in het overzicht. Kleur is nooit
 * het enige signaal: naam, vinkje en prijs staan er altijd bij.
 */
const LOOK: Record<string, { icon: LucideIcon; tone: string }> = {
  start: { icon: Rocket, tone: "14 165 233" },
  groei: { icon: TrendingUp, tone: "16 185 129" },
  pro: { icon: Gauge, tone: "99 102 241" },
  maatwerk: { icon: Sparkles, tone: "139 92 246" },
  "ai-chatbot": { icon: Bot, tone: "59 130 246" },
  "ai-opvolging": { icon: Zap, tone: "245 158 11" },
  "ai-content": { icon: PenLine, tone: "236 72 153" },
  "lokale-seo": { icon: MapPin, tone: "20 184 166" },
  huisstijl: { icon: Palette, tone: "217 70 239" },
  "extra-paginas": { icon: Layers, tone: "249 115 22" },
  onderhoud: { icon: ShieldCheck, tone: "6 182 212" },
};
const lookVan = (id: string) => LOOK[id] ?? { icon: Sparkles, tone: "99 102 241" };
const toon = (id: string, extra?: Record<string, string>) => ({ ["--tone" as string]: lookVan(id).tone, ...extra }) as React.CSSProperties;

/** Rand en gloed van een keuzetegel, zoals de keuzekaarten in het aanvraagformulier. */
const tegel = (aan: boolean) =>
  cn(
    "group relative rounded-2xl border bg-surface text-left outline-none transition-[border-color,box-shadow,transform] duration-300 ease-premium active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-brand/50",
    aan
      ? "border-[rgb(var(--tone))] shadow-[inset_0_0_0_1px_rgb(var(--tone)),0_18px_40px_-24px_rgb(var(--tone)/0.8)]"
      : "border-line hover:-translate-y-0.5 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_16px_34px_-26px_rgb(var(--tone)/0.75)]",
  );

/** Telt vloeiend naar een nieuw bedrag; bij null ("op maat") blijft hij staan. */
function useTelOp(doel: number | null, duur = 650) {
  const [waarde, setWaarde] = React.useState(doel ?? 0);
  const huidig = React.useRef(doel ?? 0);
  React.useEffect(() => {
    if (doel === null || doel === huidig.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      huidig.current = doel;
      setWaarde(doel);
      return;
    }
    const van = huidig.current;
    const start = performance.now();
    let frame = 0;
    const stap = (nu: number) => {
      const p = Math.min(1, (nu - start) / duur);
      huidig.current = van + (doel - van) * (1 - Math.pow(1 - p, 4));
      setWaarde(huidig.current);
      if (p < 1) frame = requestAnimationFrame(stap);
    };
    frame = requestAnimationFrame(stap);
    // Vangnet: in een achtergrondtab pauzeert de browser animatieframes; dan
    // staat het eindbedrag er toch na afloop.
    const vangnet = window.setTimeout(() => {
      cancelAnimationFrame(frame);
      huidig.current = doel;
      setWaarde(doel);
    }, duur + 200);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(vangnet);
    };
  }, [doel, duur]);
  return Math.round(waarde);
}

export function PackageBuilder() {
  const { open } = useOfferte();
  const [tierId, setTierId] = React.useState<TierId>("groei");
  const [gekozen, setGekozen] = React.useState<string[]>([]);
  const [onderhoud, setOnderhoud] = React.useState(false);

  const tier = WEBSITE_TIERS.find((t) => t.id === tierId)!;
  // In de volgorde van de lijst, niet van klikken: zo springt het overzicht niet rond.
  const extras = ADDONS.filter((a) => gekozen.includes(a.id));
  const eenmalig = tier.price === null ? null : tier.price + extras.reduce((s, a) => s + a.price, 0);
  const maandelijks = extras.reduce((s, a) => s + (a.monthly ?? 0), 0) + (onderhoud ? CARE_PLAN.monthly : 0);
  const eenmaligTeller = useTelOp(eenmalig);
  const maandTeller = useTelOp(maandelijks);

  const toggle = (id: string) => setGekozen((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]));

  const aanvragen = () => {
    const delen = [tier.name, ...extras.map((a) => a.name), ...(onderhoud ? ["onderhoud"] : [])];
    const indicatie = [eenmalig !== null ? euro(eenmalig) : "op maat", maandelijks ? `${euro(maandelijks)} p/m` : ""].filter(Boolean).join(" + ");
    open({
      pakket: `${delen.join(" + ")} (indicatie ${indicatie})`,
      services: Array.from(new Set([...tier.services, ...extras.flatMap((a) => a.services)])),
      bron: "Pakketsamensteller",
    });
  };

  const ai = ADDONS.filter((a) => a.ai);
  const overig = ADDONS.filter((a) => !a.ai);
  const aantal = (lijst: Addon[]) => lijst.filter((a) => gekozen.includes(a.id)).length;
  const aantalAi = aantal(ai);
  const aantalOverig = aantal(overig);

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[1.3fr_0.7fr]">
      <div className="card p-4 sm:p-7">
        <Stap nummer={1} titel="Kies je basis" uitleg="Je website, eenmalig en excl. btw." klaar>
          <div role="radiogroup" aria-label="Basispakket" className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {WEBSITE_TIERS.map((t) => (
              <TierTegel key={t.id} tier={t} aan={t.id === tierId} onKies={() => setTierId(t.id)} />
            ))}
          </div>
        </Stap>

        <Stap
          nummer={2}
          titel="Maak hem slim met AI"
          uitleg="Werkt dag en nacht voor je, ook als je zelf druk bent."
          klaar={aantalAi > 0}
          status={aantalAi ? `${aantalAi} gekozen` : "Optioneel"}
        >
          <div className="grid gap-2.5 sm:grid-cols-3">
            {ai.map((a) => (
              <OptieKaart key={a.id} addon={a} aan={gekozen.includes(a.id)} onToggle={() => toggle(a.id)} />
            ))}
          </div>
        </Stap>

        <Stap nummer={3} titel="Extra's" uitleg="Voor een complete start." klaar={aantalOverig > 0} status={aantalOverig ? `${aantalOverig} gekozen` : "Optioneel"}>
          <div className="grid gap-2.5 sm:grid-cols-3">
            {overig.map((a) => (
              <OptieKaart key={a.id} addon={a} aan={gekozen.includes(a.id)} onToggle={() => toggle(a.id)} />
            ))}
          </div>
        </Stap>

        <Stap nummer={4} titel="Zorgeloos online" klaar={onderhoud} status={onderhoud ? "Aan" : "Optioneel"} laatste>
          <OnderhoudRegel aan={onderhoud} onChange={setOnderhoud} />
        </Stap>
      </div>

      {/* Overzicht met live totaal */}
      <aside
        aria-labelledby="pakket-overzicht"
        className="deep noise relative isolate overflow-hidden rounded-[1.6rem] border border-white/10 bg-page p-6 text-white sm:p-7 lg:sticky lg:top-24"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          {/* Gloed in de kleur van het gekozen basispakket; wisselt zacht mee. */}
          {WEBSITE_TIERS.map((t) => (
            <div
              key={t.id}
              className={cn("absolute -right-28 -top-32 h-[23rem] w-[23rem] transition-opacity duration-700 ease-premium", t.id === tier.id ? "opacity-100" : "opacity-0")}
              style={{ backgroundImage: `radial-gradient(closest-side, rgb(${lookVan(t.id).tone} / 0.3), transparent)` }}
            />
          ))}
          <div className="absolute -bottom-28 -left-20 h-72 w-72 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </div>
        <RubikCube size={40} pose="front" shadow={false} className="absolute right-2 top-2 animate-float" />

        <p id="pakket-overzicht" className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-white/55">
          Jouw pakket
        </p>
        <div
          key={tier.id}
          className="enter mt-3.5 flex items-center gap-3.5 pr-16"
          style={toon(tier.id, { "--in-y": "6px", "--dur": "0.4s" })}
        >
          <ToonIcoon id={tier.id} maat="lg" diep aan />
          <div className="min-w-0">
            <h3 className="text-[1.3rem] font-medium leading-tight tracking-[-0.01em]">{tier.name}</h3>
            <p className="mt-1 flex items-center gap-1.5 text-[11.5px] text-white/55">
              <Clock className="h-3.5 w-3.5" aria-hidden />
              {tier.delivery}
            </p>
          </div>
        </div>

        <ul className="mt-6 space-y-3 border-t border-white/10 pt-5">
          <OverzichtRegel key={tier.id} id={tier.id} naam={`Website ${tier.name}`} hoofd={tier.price ? euro(tier.price) : "Op maat"} />
          {extras.map((a) => (
            <OverzichtRegel
              key={a.id}
              id={a.id}
              naam={a.name}
              hoofd={a.price ? euro(a.price) : `${euro(a.monthly ?? 0)} p/m`}
              sub={a.price && a.monthly ? `+ ${euro(a.monthly)} p/m` : undefined}
            />
          ))}
          {onderhoud && <OverzichtRegel id={CARE_PLAN.id} naam={CARE_PLAN.name} hoofd={`${euro(CARE_PLAN.monthly)} p/m`} />}
          {extras.length === 0 && !onderhoud && (
            <li className="flex items-center gap-3 rounded-xl border border-dashed border-white/15 px-3 py-2.5 text-[12px] text-white/50">
              <span aria-hidden className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-dashed border-white/25">
                <Plus className="h-3.5 w-3.5" />
              </span>
              Maak je website slimmer met AI of een extra
            </li>
          )}
        </ul>

        <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-[12px] text-white/60">Eenmalig</dt>
            <dd className="text-[2rem] font-medium leading-none tracking-[-0.03em] tabular-nums">
              <span aria-hidden>{eenmalig === null ? "Op maat" : euro(eenmaligTeller)}</span>
              <span className="sr-only">{eenmalig === null ? "Op maat" : euro(eenmalig)}</span>
            </dd>
          </div>
          {maandelijks > 0 && (
            <div className="enter flex items-baseline justify-between gap-4" style={{ ["--in-y" as string]: "4px", ["--dur" as string]: "0.35s" }}>
              <dt className="text-[12px] text-white/60">Per maand</dt>
              <dd className="text-[1.1rem] font-medium tabular-nums">
                <span aria-hidden>{euro(maandTeller)}</span>
                <span className="sr-only">{euro(maandelijks)}</span>
              </dd>
            </div>
          )}
        </dl>
        <p className="mt-3 text-[11px] leading-relaxed text-white/45">Indicatie, excl. btw. Je ontvangt binnen 24 uur een exact voorstel.</p>
        <p className="sr-only" aria-live="polite">
          {`Indicatie: ${eenmalig === null ? "op maat" : euro(eenmalig)} eenmalig${maandelijks ? ` en ${euro(maandelijks)} per maand` : ""}.`}
        </p>

        <button type="button" onClick={aanvragen} className="btn btn-primary group mt-6 w-full">
          Vraag deze offerte aan
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </button>
        <Link href="/contact" className="mt-3 block text-center text-[12px] text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline">
          Liever eerst sparren? Plan een gratis adviesgesprek
        </Link>

        <ul className="mt-6 space-y-2 border-t border-white/10 pt-5 text-[12px] text-white/70">
          <li className="flex items-center gap-2">
            <ShieldCheck className="h-3.5 w-3.5 text-white/80" aria-hidden />
            Vrijblijvend, je zit nergens aan vast
          </li>
          <li className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-white/80" aria-hidden />
            Later uitbreiden kan altijd
          </li>
        </ul>
      </aside>
    </div>
  );
}

/** Een stap op de tijdlijn; het rondje kleurt in zodra er in die stap iets gekozen is. */
function Stap({
  nummer,
  titel,
  uitleg,
  status,
  klaar,
  laatste,
  children,
}: {
  nummer: number;
  titel: string;
  uitleg?: string;
  status?: string;
  klaar?: boolean;
  laatste?: boolean;
  children: React.ReactNode;
}) {
  // Op telefoon staat het rondje naast de titel en krijgen de keuzes de volle
  // breedte; vanaf tablet een tijdlijn met de keuzes ingesprongen.
  return (
    <section className={cn("relative sm:pl-11", !laatste && "pb-8")}>
      {!laatste && <span aria-hidden className="absolute bottom-1 left-[13px] top-9 hidden w-px bg-line sm:block" />}
      <div className="flex items-center gap-3">
        <span
          aria-hidden
          className={cn(
            "grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold tabular-nums transition-[color,border-color,box-shadow] duration-500 ease-premium sm:absolute sm:left-0 sm:top-0",
            klaar ? "accent-ink" : "border border-line-strong bg-surface text-ink-muted",
          )}
        >
          {nummer}
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-[14.5px] font-semibold text-ink">
            <span className="sr-only">Stap {nummer}: </span>
            {titel}
          </h3>
          {status && (
            <span className={cn("text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300", klaar ? "text-ink" : "text-ink-subtle")}>{status}</span>
          )}
        </div>
      </div>
      {uitleg && <p className="mt-1 pl-10 text-[12px] text-ink-muted sm:mt-0.5 sm:pl-0">{uitleg}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

const ICOON_MAAT = {
  sm: ["h-7 w-7", "h-3.5 w-3.5"],
  md: ["h-9 w-9", "h-[17px] w-[17px]"],
  lg: ["h-11 w-11", "h-5 w-5"],
} as const;

/** Zacht gekleurd icoonrondje met gloed; leest `--tone` van de ouder. */
function ToonIcoon({ id, aan, maat = "md", diep }: { id: string; aan?: boolean; maat?: keyof typeof ICOON_MAAT; diep?: boolean }) {
  const { icon: Icon } = lookVan(id);
  const [vak, icoon] = ICOON_MAAT[maat];
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full transition-[box-shadow,transform] duration-300 ease-premium",
        vak,
        // Op wit een tikje dieper getint, zodat lichte tonen (groen, hemelsblauw) goed leesbaar blijven.
        diep
          ? "bg-[rgb(var(--tone)/0.18)] text-[rgb(var(--tone))]"
          : "text-[color:color-mix(in_srgb,rgb(var(--tone))_80%,black)] dark:text-[rgb(var(--tone))]",
        !diep && (aan ? "bg-[rgb(var(--tone)/0.18)]" : "bg-[rgb(var(--tone)/0.12)]"),
        // De gloed zit vooral ónder het rondje: een brede gloed eromheen liet
        // het (doorzichtige) rondje er bleek uitzien, als een gat in het licht.
        aan
          ? "scale-105 shadow-[0_10px_20px_-8px_rgb(var(--tone)/0.85)]"
          : "shadow-[0_6px_16px_-10px_rgb(var(--tone)/0.6)] group-hover:shadow-[0_8px_18px_-9px_rgb(var(--tone)/0.7)]",
      )}
    >
      <Icon className={icoon} strokeWidth={1.7} />
    </span>
  );
}

/** Vinkje (vierkant) of keuzerondje, gevuld in de kleur van de keuze. */
function Vinkje({ aan, rond }: { aan: boolean; rond?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid h-5 w-5 shrink-0 place-items-center border transition-[background-color,border-color,box-shadow] duration-200",
        rond ? "rounded-full" : "rounded-[6px]",
        aan ? "border-transparent bg-[rgb(var(--tone))] text-white shadow-[0_4px_12px_-4px_rgb(var(--tone)/0.8)]" : "border-line-strong bg-surface",
      )}
    >
      {aan && <Check className="h-3 w-3" strokeWidth={3} />}
    </span>
  );
}

function TierTegel({ tier: t, aan, onKies }: { tier: Tier; aan: boolean; onKies: () => void }) {
  return (
    <button type="button" role="radio" aria-checked={aan} onClick={onKies} style={toon(t.id)} className={cn(tegel(aan), "flex flex-col p-3.5")}>
      {t.highlight && (
        <span className="absolute -top-2 left-3 inline-flex items-center gap-1 rounded-full bg-ink px-2 py-[3px] text-[8.5px] font-semibold uppercase tracking-[0.14em] text-page shadow-[0_6px_14px_-6px_rgb(0_0_0/0.45)]">
          <Star className="h-2.5 w-2.5 fill-current" aria-hidden />
          Meest gekozen
        </span>
      )}
      <span className="flex items-start justify-between gap-2">
        <ToonIcoon id={t.id} aan={aan} />
        <Vinkje aan={aan} rond />
      </span>
      <span className="mt-3 block text-[13px] font-semibold leading-tight text-ink">{t.name}</span>
      <span className="mt-1 block text-[12.5px] text-ink-muted tabular-nums">{t.price ? euro(t.price) : "Op maat"}</span>
    </button>
  );
}

/** Uitbreiding: op telefoon een rij (zoals in het formulier), vanaf tablet een kaartje. */
function OptieKaart({ addon: a, aan, onToggle }: { addon: Addon; aan: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={aan}
      onClick={onToggle}
      style={toon(a.id)}
      className={cn(tegel(aan), "flex h-full items-start gap-3.5 p-3.5 sm:flex-col sm:gap-0")}
    >
      <span className="flex shrink-0 items-start justify-between sm:w-full">
        <ToonIcoon id={a.id} aan={aan} />
        <span className="hidden sm:block">
          <Vinkje aan={aan} />
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col self-stretch sm:mt-3">
        <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span className="text-[13px] font-semibold leading-snug text-ink">{a.name}</span>
          {a.popular && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink/[0.06] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-ink dark:bg-white/10">
              <Star className="h-2.5 w-2.5 fill-current" aria-hidden />
              Populair
            </span>
          )}
        </span>
        <span className="mt-1 flex-1 text-[12px] leading-snug text-ink-muted">{a.description}</span>
        <span className="mt-3 text-[12.5px] font-medium text-ink tabular-nums">
          {a.price ? euro(a.price) : `${euro(a.monthly ?? 0)} p/m`}
          {a.price && a.monthly ? <span className="font-normal text-ink-muted"> + {euro(a.monthly)} p/m</span> : null}
          {!a.price && <span className="font-normal text-ink-muted"> · geen opstartkosten</span>}
        </span>
      </span>
      <span className="sm:hidden">
        <Vinkje aan={aan} />
      </span>
    </button>
  );
}

function OnderhoudRegel({ aan, onChange }: { aan: boolean; onChange: (aan: boolean) => void }) {
  const prijs = `${euro(CARE_PLAN.monthly)} p/m`;
  return (
    <label
      style={toon(CARE_PLAN.id)}
      className={cn(tegel(aan), "flex cursor-pointer items-center gap-3.5 p-3.5 has-[input:focus-visible]:ring-2 has-[input:focus-visible]:ring-brand/50")}
    >
      <ToonIcoon id={CARE_PLAN.id} aan={aan} />
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-semibold text-ink">{CARE_PLAN.name}</span>
        <span className="mt-0.5 block text-[12px] leading-snug text-ink-muted">{CARE_PLAN.description}</span>
        <span className="mt-1.5 block text-[12.5px] font-medium text-ink tabular-nums sm:hidden">{prijs}</span>
      </span>
      <span className="flex shrink-0 items-center gap-3">
        <span className="hidden text-[12.5px] font-medium text-ink tabular-nums sm:block">{prijs}</span>
        <input type="checkbox" role="switch" checked={aan} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
        <span
          aria-hidden
          className={cn(
            "relative h-6 w-11 rounded-full transition-[background-color,box-shadow] duration-300",
            aan ? "bg-[rgb(var(--tone))] shadow-[0_6px_16px_-6px_rgb(var(--tone)/0.8)]" : "bg-line-strong",
          )}
        >
          <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ease-premium", aan ? "translate-x-[22px]" : "translate-x-0.5")} />
        </span>
      </span>
    </label>
  );
}

/** Regel in het overzicht: gekleurd icoontje, naam en bedrag (maandbedrag eronder). */
function OverzichtRegel({ id, naam, hoofd, sub }: { id: string; naam: string; hoofd: string; sub?: string }) {
  return (
    <li className="enter flex items-center gap-3" style={toon(id, { "--in-y": "6px", "--dur": "0.35s" })}>
      <ToonIcoon id={id} maat="sm" diep aan />
      <span className="min-w-0 flex-1 text-[12.5px] leading-snug text-white/80">{naam}</span>
      <span className="shrink-0 text-right tabular-nums">
        <span className="block text-[12.5px] text-white">{hoofd}</span>
        {sub && <span className="block text-[11px] text-white/50">{sub}</span>}
      </span>
    </li>
  );
}

/* ── Gratis website-scan ───────────────────────────────────────────────── */

export function WebsiteScan() {
  const [status, setStatus] = React.useState<"idle" | "bezig" | "klaar">("idle");
  const [fout, setFout] = React.useState<string | null>(null);
  const [velden, setVelden] = React.useState<Record<string, string>>({});
  const startedAt = React.useRef(Date.now());

  async function verstuur(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setStatus("bezig");
    setFout(null);
    setVelden({});
    const r = await submitLead({
      type: "scan",
      name: data.name,
      email: data.email,
      siteUrl: data.siteUrl,
      website: data.website,
      startedAt: startedAt.current,
      extra: { Bron: "Prijzenpagina: gratis website-scan" },
    });
    if (!r.ok) {
      setStatus("idle");
      setFout(r.message);
      setVelden(toFieldErrorMap(r.errors));
      return;
    }
    setStatus("klaar");
  }

  const veld =
    "w-full rounded-xl border border-white/12 bg-white/[0.06] px-3.5 py-3 text-[13.5px] text-white outline-none transition-[border-color,box-shadow,background-color] duration-300 placeholder:text-white/40 hover:border-white/25 focus:border-white/45 focus:bg-white/[0.09] focus:shadow-[0_0_0_4px_rgb(255_255_255/0.08)] aria-[invalid=true]:border-red-400/70";

  return (
    <div className="deep noise relative isolate grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-page text-white lg:grid-cols-[1.05fr_0.95fr]">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-24 h-80 w-80 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
        <div className="absolute -bottom-32 right-[20%] h-96 w-96 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-[0.12]" />
      </div>
      <div className="relative p-7 sm:p-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/70">
          <Wand2 className="h-3.5 w-3.5" aria-hidden />
          Gratis website-scan
        </p>
        <h3 className="mt-4 max-w-md text-[1.7rem] font-medium leading-tight tracking-[-0.02em]">Al een website? Ontdek wat hij je laat liggen.</h3>
        <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-white/65">
          We lopen je website persoonlijk na en mailen je binnen één werkdag de belangrijkste verbeterpunten. Gratis en zonder verplichtingen.
        </p>
        <ul className="mt-6 grid max-w-md grid-cols-2 gap-2.5 text-[12.5px] text-white/80">
          {[
            { icon: Gauge, t: "Snelheid" },
            { icon: Search, t: "Vindbaarheid" },
            { icon: Target, t: "Conversie" },
            { icon: Sparkles, t: "AI-kansen" },
          ].map(({ icon: Icon, t }) => (
            <li key={t} className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5">
              <Icon className="h-4 w-4 text-white/80" aria-hidden />
              {t}
            </li>
          ))}
        </ul>
        <RubikCube size={70} pose="tilt" className="absolute -bottom-6 right-6 hidden animate-float opacity-90 sm:block lg:right-2" />
      </div>

      <div className="relative border-t border-white/10 p-7 sm:p-10 lg:border-l lg:border-t-0">
        {status === "klaar" ? (
          <div className="flex h-full flex-col items-start justify-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#0a0b10]">
              <Check className="h-6 w-6" strokeWidth={2.6} aria-hidden />
            </span>
            <p className="mt-5 text-[1.25rem] font-medium">Je scan staat ingepland</p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">Binnen één werkdag ontvang je de verbeterpunten in je mailbox. Er staat al een bevestiging klaar.</p>
          </div>
        ) : (
          <form onSubmit={verstuur} noValidate className="relative grid gap-3.5">
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0" />
            {fout && (
              <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-[12.5px] text-red-300">
                {fout}
              </p>
            )}
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Je website</span>
              <input name="siteUrl" inputMode="url" autoComplete="url" placeholder="www.jouwbedrijf.nl" className={veld} aria-invalid={!!velden.siteUrl || undefined} />
              {velden.siteUrl && <span className="mt-1 block text-[12px] text-red-300">{velden.siteUrl}</span>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">Naam</span>
              <input name="name" autoComplete="name" placeholder="Je naam" className={veld} aria-invalid={!!velden.name || undefined} />
              {velden.name && <span className="mt-1 block text-[12px] text-red-300">{velden.name}</span>}
            </label>
            <label className="block">
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/60">E-mailadres</span>
              <input name="email" type="email" inputMode="email" autoComplete="email" placeholder="naam@bedrijf.nl" className={veld} aria-invalid={!!velden.email || undefined} />
              {velden.email && <span className="mt-1 block text-[12px] text-red-300">{velden.email}</span>}
            </label>
            <button type="submit" disabled={status === "bezig"} className="btn btn-primary mt-1 w-full disabled:opacity-60">
              {status === "bezig" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                  Versturen…
                </>
              ) : (
                <>
                  Vraag mijn gratis scan aan
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </>
              )}
            </button>
            <p className="text-[11px] leading-relaxed text-white/45">
              We gebruiken je gegevens alleen voor deze scan. Lees ons{" "}
              <Link href="/privacybeleid" className="underline underline-offset-2 hover:text-white">
                privacybeleid
              </Link>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

/** Oude standaardexport: de pakketten. */
export default PricingTiers;
