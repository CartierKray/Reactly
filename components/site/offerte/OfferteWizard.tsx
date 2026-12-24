"use client";

/**
 * components/site/offerte/OfferteWizard.tsx
 *
 * De aanvraag in stappen, voor elke dienst. Werkt op de pagina /offerte én als
 * venster (OfferteDialog) vanaf elke "Start je aanvraag"- of "Offerte"-knop.
 *
 *  - in de stijl van de MEDVi-intake (zoals bij MacroTrack): één smalle,
 *    gecentreerde kolom, één vraag per scherm, een dunne segmentbalk, grote
 *    keuzekaarten en de knop direct onder de vraag;
 *  - meerdere keuzes per vraag waar dat kan (diensten, doelen, situatie);
 *    planning en budget zijn één keuze en gaan daarna vanzelf door;
 *  - bij elke vraag een optionele opmerking;
 *  - pas op de laatste stap een rustig overzicht: per vraag één regel, met
 *    "wijzig", vlak boven de verstuurknop;
 *  - een half ingevulde aanvraag blijft bewaard zolang de pagina openstaat (ook
 *    als je het venster sluit) en, met toestemming voor functionele cookies,
 *    ook na herladen (sessionStorage);
 *  - ?dienst=seo,ai of ?pakket=Groei (of een preset vanuit het venster) vult de
 *    eerste stap alvast in.
 *
 * Versturen gaat via submitLead → /api/leads: naar het team vanaf
 * info@reactly.nl, met een bevestigingsmail aan de klant en een
 * conversiemelding (na toestemming) voor Google Ads en Meta.
 */

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Compass,
  Gauge,
  Heart,
  Loader2,
  MessageSquarePlus,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Wallet,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

import { Wordmark } from "../Brand";
import { WhatsAppIcon } from "../WhatsAppIcon";
import { track } from "@/lib/analytics";
import { readConsent } from "@/lib/consent";
import type { OffertePreset } from "@/lib/offerte";
import { SERVICES } from "@/lib/content";
import { submitLead, toFieldErrorMap } from "@/lib/leads/client";
import { BUREAU, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/* ── Vragen ─────────────────────────────────────────────────────────────── */

type Option = { value: string; label: string; hint?: string; icon: LucideIcon; tone: string };

const TONES: Record<string, string> = {
  webdesign: "99 102 241",
  development: "6 182 212",
  seo: "16 185 129",
  advertising: "245 158 11",
  social: "236 72 153",
  branding: "217 70 239",
  ecommerce: "249 115 22",
  conversie: "20 184 166",
  ai: "59 130 246",
};

const SERVICE_OPTIONS: Option[] = SERVICES.map((s) => ({
  value: s.id,
  label: s.title,
  hint: s.short,
  icon: s.icon,
  tone: TONES[s.id] ?? "99 102 241",
}));

const GOALS: Option[] = [
  { value: "Meer leads en aanvragen", label: "Meer leads en aanvragen", hint: "Meer offertes, telefoontjes en afspraken", icon: TrendingUp, tone: "16 185 129" },
  { value: "Meer online verkopen", label: "Meer online verkopen", hint: "Meer omzet uit je webshop", icon: ShoppingBag, tone: "249 115 22" },
  { value: "Beter gevonden worden", label: "Beter gevonden worden", hint: "Hoger in Google, lokaal en landelijk", icon: Search, tone: "59 130 246" },
  { value: "Een sterker merk", label: "Een sterker merk", hint: "Uitstraling die vertrouwen wekt", icon: Heart, tone: "217 70 239" },
  { value: "Tijd besparen met AI en automatisering", label: "Tijd besparen met AI", hint: "Chatbots, slimme opvolging en automatisering", icon: Zap, tone: "245 158 11" },
  { value: "Iets anders", label: "Iets anders", hint: "Vertel het ons in een opmerking", icon: Compass, tone: "99 102 241" },
];

const SITUATIONS: Option[] = [
  { value: "Ik begin vanaf nul", label: "Ik begin vanaf nul", hint: "Nog geen website of campagnes", icon: Rocket, tone: "99 102 241" },
  { value: "Mijn website moet beter", label: "Mijn website moet beter", hint: "Verouderd, traag of levert te weinig op", icon: Gauge, tone: "6 182 212" },
  { value: "Mijn webshop moet beter", label: "Mijn webshop moet beter", hint: "Meer conversie of een nieuw platform", icon: ShoppingBag, tone: "249 115 22" },
  { value: "Ik wil mijn marketing uitbreiden", label: "Mijn marketing uitbreiden", hint: "Site staat, nu meer bereik en leads", icon: Target, tone: "236 72 153" },
];

const TIMING: Option[] = [
  { value: "Zo snel mogelijk", label: "Zo snel mogelijk", hint: "Liefst deze maand nog live", icon: Zap, tone: "245 158 11" },
  { value: "Binnen 1 maand", label: "Binnen 1 maand", icon: Clock, tone: "16 185 129" },
  { value: "Binnen 3 maanden", label: "Binnen 3 maanden", icon: Clock, tone: "59 130 246" },
  { value: "Ik oriënteer me nog", label: "Ik oriënteer me nog", hint: "Eerst een goed beeld van de mogelijkheden", icon: Compass, tone: "99 102 241" },
];

const BUDGETS: Option[] = [
  { value: "Tot € 1.000", label: "Tot € 1.000", hint: "Bijvoorbeeld een site tot 5 pagina's", icon: Wallet, tone: "16 185 129" },
  { value: "€ 1.000 – € 2.500", label: "€ 1.000 – € 2.500", icon: Wallet, tone: "6 182 212" },
  { value: "€ 2.500 – € 5.000", label: "€ 2.500 – € 5.000", icon: Wallet, tone: "59 130 246" },
  { value: "Meer dan € 5.000", label: "Meer dan € 5.000", icon: Wallet, tone: "217 70 239" },
  { value: "Weet ik nog niet", label: "Weet ik nog niet", hint: "We adviseren je wat past", icon: Sparkles, tone: "99 102 241" },
];

type ChoiceField = "services" | "goals" | "situations" | "timing" | "budget";
type StepId = "diensten" | "doel" | "situatie" | "planning" | "budget" | "gegevens";

type ChoiceStep = {
  id: StepId;
  group: number;
  kind: "choice";
  multiple: boolean;
  field: ChoiceField;
  label: string;
  title: string;
  subtitle?: string;
  options: Option[];
};
type ContactStep = { id: "gegevens"; group: number; kind: "contact"; label: string; title: string; subtitle?: string };
type Step = ChoiceStep | ContactStep;

const STEPS: Step[] = [
  { id: "diensten", group: 0, kind: "choice", multiple: true, field: "services", label: "Diensten", title: "Waar kunnen we je mee helpen?", subtitle: "Kies alles wat van toepassing is. Twijfel je? Kies wat het dichtst in de buurt komt.", options: SERVICE_OPTIONS },
  { id: "doel", group: 1, kind: "choice", multiple: true, field: "goals", label: "Doel", title: "Wat wil je ermee bereiken?", subtitle: "Meerdere doelen kiezen mag. Zo weten we waar we de nadruk op leggen.", options: GOALS },
  { id: "situatie", group: 1, kind: "choice", multiple: true, field: "situations", label: "Situatie", title: "Wat is je huidige situatie?", subtitle: "Kies wat er voor jou geldt.", options: SITUATIONS },
  { id: "planning", group: 2, kind: "choice", multiple: false, field: "timing", label: "Planning", title: "Wanneer wil je starten?", options: TIMING },
  { id: "budget", group: 2, kind: "choice", multiple: false, field: "budget", label: "Budget", title: "Welk budget heb je in gedachten?", subtitle: "Eenmalig voor web, of per maand voor marketing. Een indicatie is genoeg.", options: BUDGETS },
  { id: "gegevens", group: 3, kind: "contact", label: "Gegevens", title: "Waar mogen we je voorstel naartoe sturen?", subtitle: "Binnen 24 uur ontvang je een voorstel op maat, met planning en investering." },
];
const GROUPS = ["Diensten", "Doel", "Planning", "Gegevens"];

type Answers = {
  services: string[];
  goals: string[];
  situations: string[];
  timing: string[];
  budget: string[];
  notes: Partial<Record<StepId, string>>;
  name: string;
  company: string;
  email: string;
  phone: string;
  siteUrl: string;
  message: string;
  newsletter: boolean;
};

const LEEG: Answers = {
  services: [],
  goals: [],
  situations: [],
  timing: [],
  budget: [],
  notes: {},
  name: "",
  company: "",
  email: "",
  phone: "",
  siteUrl: "",
  message: "",
  newsletter: false,
};
const OPSLAG = "reactly-offerte-v2";


type Draft = { a: Answers; index: number; pakket: string };
/** Blijft bestaan zolang de pagina openstaat: sluiten van het venster wist niets. */
let geheugen: Draft | null = null;

/** Welke diensten bij een pakket horen (voor ?pakket=… of een preset). */
function dienstenBijPakket(pakket: string): string[] {
  const p = pakket.toLowerCase();
  const uit = new Set<string>();
  if (p.includes("seo")) uit.add("seo");
  if (p.includes("ads")) ["advertising", "social"].forEach((d) => uit.add(d));
  if (p.includes("content")) ["social", "branding"].forEach((d) => uit.add(d));
  if (p.includes("webshop") || p.includes("e-commerce")) uit.add("ecommerce");
  if (/\bai\b|chatbot|automat/.test(p)) uit.add("ai");
  if (p.includes("brand")) uit.add("branding");
  if (!uit.size || /site|start|groei|pro|premium|enterprise|website/.test(p)) ["webdesign", "development"].forEach((d) => uit.add(d));
  return Array.from(uit);
}

const titelVan = (id: string) => SERVICES.find((s) => s.id === id)?.title ?? id;
const geldigeDiensten = (ids: string[]) => ids.filter((d) => SERVICES.some((s) => s.id === d));
const isBeantwoord = (a: Answers, s: Step) => (s.kind === "choice" ? a[s.field].length > 0 : Boolean(a.name.trim() && a.email.trim()));
const waardenVan = (a: Answers, s: Step): string[] =>
  s.kind === "choice" ? (s.field === "services" ? a.services.map(titelVan) : a[s.field]) : [a.name, a.email].filter(Boolean);

/* ── Onderdelen ─────────────────────────────────────────────────────────── */

/** Segmentbalk zoals in de MEDVi-intake: één dun segment per groep vragen. */
function Progress({ current }: { current: number }) {
  return (
    <div
      className="flex items-center gap-1.5"
      role="progressbar"
      aria-valuemin={1}
      aria-valuemax={GROUPS.length}
      aria-valuenow={current + 1}
      aria-label={`Stap ${current + 1} van ${GROUPS.length}: ${GROUPS[current]}`}
    >
      {GROUPS.map((g, i) => (
        <div key={g} className="h-1 flex-1 overflow-hidden rounded-full bg-ink/[0.08]">
          <div className="h-full rounded-full bg-ink transition-[width] duration-500 ease-premium" style={{ width: i <= current ? "100%" : "0%" }} />
        </div>
      ))}
    </div>
  );
}

/**
 * Keuzekaart: de hele kaart is één knop, groot genoeg voor een duim. Elke keuze
 * heeft zijn eigen kleur (`--tone`): een zacht gekleurd icoonrondje met gloed,
 * en bij hover en keuze een gekleurde rand en gloed onder de kaart.
 */
function ChoiceCard({
  option,
  selected,
  multiple,
  compact,
  onSelect,
  i,
}: {
  option: Option;
  selected: boolean;
  multiple: boolean;
  /** In twee kolommen alleen het label: rustiger en niets dat afbreekt. */
  compact?: boolean;
  onSelect: () => void;
  i: number;
}) {
  const Icon = option.icon;
  return (
    <button
      type="button"
      onClick={onSelect}
      role={multiple ? "checkbox" : "radio"}
      aria-checked={selected}
      style={{ ["--tone" as string]: option.tone, ["--i" as string]: i, ["--stagger" as string]: "30ms", ["--in-y" as string]: "8px", ["--dur" as string]: "0.4s" }}
      className={cn(
        "enter group relative flex w-full items-center gap-3.5 rounded-2xl border bg-surface px-3.5 py-3 text-left outline-none transition-[border-color,box-shadow,transform] duration-300 ease-premium active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-brand/50",
        selected
          ? "border-[rgb(var(--tone))] shadow-[inset_0_0_0_1px_rgb(var(--tone)),0_18px_40px_-24px_rgb(var(--tone)/0.8)]"
          : "border-line hover:-translate-y-0.5 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_16px_34px_-26px_rgb(var(--tone)/0.75)]",
      )}
    >
      <span
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[rgb(var(--tone)/0.12)] text-[rgb(var(--tone))] transition-[box-shadow,transform] duration-300 ease-premium",
          selected
            ? "scale-105 shadow-[0_8px_22px_-6px_rgb(var(--tone)/0.75)]"
            : "shadow-[0_6px_16px_-10px_rgb(var(--tone)/0.6)] group-hover:shadow-[0_8px_20px_-8px_rgb(var(--tone)/0.7)]",
        )}
      >
        <Icon className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[14px] font-medium leading-snug text-ink">{option.label}</span>
        {option.hint && !compact && <span className="mt-0.5 block text-[12.5px] leading-snug text-ink-muted">{option.hint}</span>}
      </span>
      <span
        aria-hidden
        className={cn(
          "grid h-[22px] w-[22px] shrink-0 place-items-center border transition-colors duration-200",
          multiple ? "rounded-[7px]" : "rounded-full",
          selected ? "border-transparent bg-[rgb(var(--tone))] text-white shadow-[0_4px_12px_-4px_rgb(var(--tone)/0.8)]" : "border-line-strong",
        )}
      >
        {selected && <Check className="h-3 w-3" strokeWidth={3} />}
      </span>
    </button>
  );
}

/** Opmerking per vraag: ingeklapt een rustig linkje, uitgeklapt een tekstvak. */
function NoteField({ value, onChange, open, onOpen }: { value: string; onChange: (v: string) => void; open: boolean; onOpen: () => void }) {
  const ref = React.useRef<HTMLTextAreaElement>(null);
  React.useEffect(() => {
    if (open && !value) ref.current?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  if (!open)
    return (
      <button type="button" onClick={onOpen} className="mt-4 inline-flex items-center gap-2 rounded-full px-1 py-1 text-[12.5px] font-medium text-ink-muted transition-colors hover:text-ink">
        <MessageSquarePlus className="h-4 w-4" strokeWidth={1.8} aria-hidden />
        Opmerking toevoegen
      </button>
    );
  return (
    <label className="enter mt-4 block" style={{ ["--in-y" as string]: "6px", ["--dur" as string]: "0.35s" }}>
      <span className="mb-1.5 flex items-center justify-between text-[12.5px] font-medium text-ink">
        Opmerking <span className="font-normal text-ink-subtle tabular-nums">{value.length}/500</span>
      </span>
      <textarea
        ref={ref}
        rows={2}
        maxLength={500}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Iets wat we moeten weten? Bijvoorbeeld een voorbeeldsite die je mooi vindt."
        className="w-full resize-y rounded-2xl border border-line bg-surface px-4 py-3 text-[13.5px] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink-subtle/80 hover:border-ink/25 focus:border-ink/60 focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.10)]"
      />
    </label>
  );
}

/** Het overzicht op de laatste stap: per vraag één regel, met "Wijzig". Geen chips, geen percentages. */
function Samenvatting({ a, pakket, onGa }: { a: Answers; pakket: string; onGa: (i: number) => void }) {
  const rijen = STEPS.map((s, i) => ({ s, i })).filter(({ s }) => s.kind === "choice" && isBeantwoord(a, s));
  if (!rijen.length && !pakket) return null;
  return (
    <section aria-labelledby="offerte-samenvatting" className="rounded-2xl bg-surface-sunken/70 px-4 py-1">
      <h3 id="offerte-samenvatting" className="sr-only">
        Jouw aanvraag
      </h3>
      <dl className="divide-y divide-line">
        {pakket && (
          <div className="flex items-baseline gap-4 py-3">
            <dt className="w-20 shrink-0 text-[12.5px] text-ink-muted">Pakket</dt>
            <dd className="min-w-0 flex-1 text-[13.5px] font-medium text-ink">{pakket}</dd>
          </div>
        )}
        {rijen.map(({ s, i }) => {
          const notitie = a.notes[s.id]?.trim();
          return (
            <div key={s.id} className="flex items-baseline gap-4 py-3">
              <dt className="w-20 shrink-0 text-[12.5px] text-ink-muted">{s.label}</dt>
              <dd className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
                <span className="min-w-0 text-[13.5px] leading-snug text-ink">
                  {waardenVan(a, s).join(", ")}
                  {notitie && <span className="mt-0.5 block truncate text-[12px] text-ink-muted">“{notitie}”</span>}
                </span>
                <button
                  type="button"
                  onClick={() => onGa(i)}
                  aria-label={`${s.label} wijzigen`}
                  className="shrink-0 text-[12px] font-medium text-ink-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  Wijzig
                </button>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

/** Vertrouwen onder de knop, in één stille regel. */
function Vertrouwen() {
  return (
    <p className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11.5px] text-ink-subtle">
      <span className="inline-flex items-center gap-1.5">
        <ShieldCheck className="h-3.5 w-3.5" aria-hidden />
        Vrijblijvend
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-3.5 w-3.5" aria-hidden />
        Voorstel binnen 24 uur
      </span>
      <span className="inline-flex items-center gap-1.5">
        <Star className="h-3.5 w-3.5 fill-current text-[#00b67a]" aria-hidden />
        4,8 op Trustpilot
      </span>
    </p>
  );
}

/* ── De wizard ──────────────────────────────────────────────────────────── */

export default function OfferteWizard({
  variant = "page",
  preset,
  presetKey,
  onClose,
}: {
  variant?: "page" | "dialog";
  preset?: OffertePreset;
  presetKey?: number;
  onClose?: () => void;
}) {
  const dialog = variant === "dialog";
  const [index, setIndex] = React.useState(geheugen?.index ?? 0);
  const [richting, setRichting] = React.useState(1);
  const [a, setA] = React.useState<Answers>(geheugen?.a ?? LEEG);
  const [pakket, setPakket] = React.useState(geheugen?.pakket ?? "");
  const [open, setOpen] = React.useState<Partial<Record<StepId, boolean>>>({});
  const [honeypot, setHoneypot] = React.useState("");
  const [bezig, setBezig] = React.useState(false);
  const [klaar, setKlaar] = React.useState(false);
  const [fout, setFout] = React.useState<string | null>(null);
  const [velden, setVelden] = React.useState<Record<string, string>>({});
  const startedAt = React.useRef(Date.now());
  const kopRef = React.useRef<HTMLHeadingElement>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const eersteRender = React.useRef(true);
  const autoTimer = React.useRef<number | null>(null);

  const step = STEPS[index];
  const laatste = index === STEPS.length - 1;

  // Pagina: vooraf invullen vanuit de URL, of een bewaarde halve aanvraag herstellen.
  React.useEffect(() => {
    if (dialog) return;
    const q = new URLSearchParams(window.location.search);
    const dienst = q.get("dienst");
    const pk = q.get("pakket");
    if (!dienst && !pk && !geheugen) {
      try {
        const bewaard = readConsent()?.functional ? sessionStorage.getItem(OPSLAG) : null;
        if (bewaard) {
          const b = JSON.parse(bewaard) as Draft;
          setA({ ...LEEG, ...b.a, notes: b.a?.notes ?? {} });
          setIndex(Math.min(Math.max(0, b.index), STEPS.length - 1));
          if (b.pakket) setPakket(b.pakket);
          return;
        }
      } catch {
        /* niets bewaard */
      }
    }
    pasPresetToe({ services: dienst ? dienst.split(",") : undefined, pakket: pk ?? undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Venster: elke keer dat het met een preset opent, die toepassen.
  React.useEffect(() => {
    if (!dialog || presetKey === undefined) return;
    if (klaar) {
      // Na een verstuurde aanvraag begint een nieuwe opening fris.
      setKlaar(false);
      setA({ ...LEEG, name: a.name, company: a.company, email: a.email, phone: a.phone });
      setPakket("");
      setIndex(0);
    }
    pasPresetToe(preset);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetKey]);

  function pasPresetToe(p?: OffertePreset) {
    if (!p) return;
    const begin = new Set<string>(geldigeDiensten(p.services ?? []));
    if (p.pakket) {
      setPakket(p.pakket);
      dienstenBijPakket(p.pakket).forEach((d) => begin.add(d));
    }
    if (begin.size) {
      setA((x) => ({ ...x, services: Array.from(new Set([...x.services, ...begin])) }));
      setRichting(-1);
      setIndex(0);
    }
  }

  // Bewaren: in het geheugen altijd, in sessionStorage alleen met toestemming.
  React.useEffect(() => {
    if (klaar) return;
    geheugen = { a, index, pakket };
    try {
      if (readConsent()?.functional) sessionStorage.setItem(OPSLAG, JSON.stringify(geheugen));
    } catch {
      /* privémodus */
    }
  }, [a, index, pakket, klaar]);

  // Nieuwe stap: focus naar de vraag (schermlezers en toetsenbord), bovenaan beginnen.
  React.useEffect(() => {
    if (eersteRender.current) {
      eersteRender.current = false;
      if (dialog) kopRef.current?.focus({ preventScroll: true });
      return;
    }
    kopRef.current?.focus({ preventScroll: true });
    if (dialog) scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    else {
      const top = kopRef.current?.closest("[data-wizard]")?.getBoundingClientRect().top ?? 0;
      if (top < 0) window.scrollBy({ top: top - 96, behavior: "smooth" });
    }
    if (!klaar) track("offerte_step", { step: STEPS[index].id, variant });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, klaar]);

  React.useEffect(
    () => () => {
      if (autoTimer.current) window.clearTimeout(autoTimer.current);
    },
    [],
  );

  const kanVerder = step.kind === "choice" ? a[step.field].length > 0 : true;

  const naar = (i: number) => {
    if (autoTimer.current) window.clearTimeout(autoTimer.current);
    setRichting(i > index ? 1 : -1);
    setIndex(Math.min(Math.max(0, i), STEPS.length - 1));
  };
  const volgende = () => kanVerder && !laatste && naar(index + 1);
  const terug = () => index > 0 && naar(index - 1);

  const kies = (s: ChoiceStep, value: string) => {
    if (s.multiple) {
      setA((x) => ({ ...x, [s.field]: x[s.field].includes(value) ? x[s.field].filter((v) => v !== value) : [...x[s.field], value] }));
      return;
    }
    setA((x) => ({ ...x, [s.field]: [value] }));
    // Eén keuze: vanzelf door, tenzij je net een opmerking aan het schrijven bent.
    if (open[s.id] || a.notes[s.id]) return;
    if (autoTimer.current) window.clearTimeout(autoTimer.current);
    autoTimer.current = window.setTimeout(() => {
      setRichting(1);
      setIndex((i) => Math.min(i + 1, STEPS.length - 1));
    }, 280);
  };

  const zetNotitie = (id: StepId, v: string) => setA((x) => ({ ...x, notes: { ...x.notes, [id]: v } }));

  async function verstuur(e: React.FormEvent) {
    e.preventDefault();
    if (bezig) return;
    setBezig(true);
    setFout(null);
    setVelden({});
    const answers: { label: string; value: string }[] = [];
    for (const s of STEPS) {
      if (s.kind === "choice" && s.field !== "services") answers.push({ label: s.label, value: a[s.field].join(", ") });
      const notitie = a.notes[s.id]?.trim();
      if (notitie) answers.push({ label: `Opmerking bij ${s.label.toLowerCase()}`, value: notitie });
    }
    const r = await submitLead({
      type: "offerte",
      name: a.name,
      company: a.company,
      email: a.email,
      phone: a.phone,
      message: a.message,
      siteUrl: a.siteUrl,
      services: a.services.map(titelVan),
      answers: answers.filter((x) => x.value),
      packageName: pakket || undefined,
      consentMarketing: a.newsletter,
      website: honeypot,
      startedAt: startedAt.current,
      extra: { Bron: dialog ? "Offerte-venster" : "Offertepagina", ...(preset?.bron ? { Startknop: preset.bron } : {}) },
    });
    setBezig(false);
    if (!r.ok) {
      setFout(r.message);
      setVelden(toFieldErrorMap(r.errors));
      if (r.errors?.some((x) => x.field === "services")) naar(0);
      return;
    }
    geheugen = null;
    try {
      sessionStorage.removeItem(OPSLAG);
    } catch {
      /* niets */
    }
    setKlaar(true);
  }

  const veld =
    "h-12 w-full rounded-2xl border border-line bg-surface px-4 text-[14px] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink-subtle/80 hover:border-ink/25 focus:border-ink/60 focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.10)] aria-[invalid=true]:border-destructive";
  const label = "mb-1.5 block text-[12.5px] font-medium text-ink";

  /* ── Bedankt ── */
  if (klaar) {
    const voornaam = a.name.trim().split(/\s+/)[0];
    const inhoud = (
      <div className="enter mx-auto flex w-full max-w-[440px] flex-col items-center text-center">
        <Wordmark className="mb-7 text-[1.35rem] text-ink" />
        <span className="grid h-14 w-14 place-items-center rounded-full bg-ink text-page">
          <Check className="h-7 w-7" strokeWidth={2.4} aria-hidden />
        </span>
        <h2 ref={kopRef} tabIndex={-1} className="mt-6 text-[1.75rem] font-medium leading-tight tracking-[-0.025em] text-ink outline-none">
          Bedankt{voornaam ? `, ${voornaam}` : ""}
        </h2>
        <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">
          We hebben je aanvraag ontvangen. Binnen 24 uur ontvang je een voorstel op maat, met planning en investering.
          {a.email ? " Er staat een bevestiging in je mailbox." : ""}
        </p>
        <ol className="mt-8 w-full divide-y divide-line border-y border-line text-left">
          {["We bekijken je aanvraag persoonlijk", "Binnen 24 uur een voorstel op maat", "Een vrijblijvende kennismaking"].map((t, i) => (
            <li key={t} className="flex items-center gap-4 py-3.5 text-[13.5px] text-ink">
              <span className="w-5 text-[12px] font-medium text-ink-subtle tabular-nums">0{i + 1}</span>
              {t}
            </li>
          ))}
        </ol>
        <div className="mt-8 flex w-full flex-col gap-2.5 sm:flex-row sm:justify-center">
          {dialog ? (
            <button type="button" onClick={onClose} className="btn btn-primary">
              Sluiten
            </button>
          ) : (
            <Link href="/" className="btn btn-primary">
              Terug naar home
            </Link>
          )}
          <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            WhatsApp ons
          </a>
        </div>
      </div>
    );
    if (dialog)
      return (
        <div data-wizard className="relative flex h-full min-h-0 items-center overflow-y-auto px-5 py-14">
          <SluitKnop onClose={onClose} />
          {inhoud}
        </div>
      );
    return (
      <div data-wizard className="mx-auto w-full max-w-[620px]">
        <div className="card px-6 py-10 sm:px-12 sm:py-14">{inhoud}</div>
      </div>
    );
  }

  /* ── Stappen ── */
  const knop = laatste ? (
    <button type="submit" disabled={bezig} className="btn btn-primary mt-6 h-12 w-full rounded-2xl text-[13px] disabled:opacity-60">
      {bezig ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          Versturen…
        </>
      ) : (
        <>
          Verstuur aanvraag
          <ArrowRight className="h-4 w-4" aria-hidden />
        </>
      )}
    </button>
  ) : (
    <button type="button" onClick={volgende} disabled={!kanVerder} className="btn btn-primary mt-7 h-12 w-full rounded-2xl text-[13px] disabled:pointer-events-none disabled:opacity-35">
      Volgende
      <ArrowRight className="h-4 w-4" aria-hidden />
    </button>
  );

  const vraag = (
    <div
      key={step.id}
      className="enter relative"
      style={{ ["--in-x" as string]: `${richting * 24}px`, ["--in-y" as string]: "0px", ["--dur" as string]: "0.4s" }}
    >
      <h2 ref={kopRef} tabIndex={-1} className="text-balance text-[1.55rem] font-medium leading-[1.15] tracking-[-0.025em] text-ink outline-none sm:text-[1.85rem]">
        {step.title}
      </h2>
      {step.subtitle && <p className="mt-2 text-pretty text-[14px] leading-relaxed text-ink-muted">{step.subtitle}</p>}

      {step.kind === "choice" ? (
        <>
          <div
            role={step.multiple ? "group" : "radiogroup"}
            aria-label={step.title}
            className={cn("mt-6 grid gap-2.5", step.options.length > 6 && "sm:grid-cols-2")}
          >
            {step.options.map((o, i) => (
              <ChoiceCard
                key={o.value}
                i={i}
                option={o}
                multiple={step.multiple}
                compact={step.options.length > 6}
                selected={a[step.field].includes(o.value)}
                onSelect={() => kies(step, o.value)}
              />
            ))}
          </div>

          {step.id === "situatie" && a.situations.some((s) => s !== "Ik begin vanaf nul") && (
            <label className="enter mt-5 block" style={{ ["--in-y" as string]: "6px" }}>
              <span className={label}>Huidige website (optioneel)</span>
              <input className={veld} inputMode="url" placeholder="www.jouwbedrijf.nl" value={a.siteUrl} onChange={(e) => setA((x) => ({ ...x, siteUrl: e.target.value }))} />
            </label>
          )}

          <NoteField
            value={a.notes[step.id] ?? ""}
            onChange={(v) => zetNotitie(step.id, v)}
            open={Boolean(open[step.id] || a.notes[step.id])}
            onOpen={() => setOpen((o) => ({ ...o, [step.id]: true }))}
          />
          {knop}
        </>
      ) : (
        <form onSubmit={verstuur} noValidate className="mt-6">
          {/* Honeypot */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0"
          />
          {fout && (
            <p role="alert" className="mb-4 rounded-2xl bg-destructive-soft px-4 py-3 text-[13px] text-destructive">
              {fout}
            </p>
          )}
          <div className="grid gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className={label}>Naam</span>
              <input className={veld} autoComplete="name" value={a.name} onChange={(e) => setA((x) => ({ ...x, name: e.target.value }))} aria-invalid={!!velden.name || undefined} required />
              {velden.name && <span className="mt-1 block text-[12px] text-destructive">{velden.name}</span>}
            </label>
            <label className="block">
              <span className={label}>E-mailadres</span>
              <input className={veld} type="email" inputMode="email" autoComplete="email" value={a.email} onChange={(e) => setA((x) => ({ ...x, email: e.target.value }))} aria-invalid={!!velden.email || undefined} required />
              {velden.email && <span className="mt-1 block text-[12px] text-destructive">{velden.email}</span>}
            </label>
            <label className="block">
              <span className={label}>
                Telefoon <span className="font-normal text-ink-subtle">(optioneel)</span>
              </span>
              <input className={veld} type="tel" inputMode="tel" autoComplete="tel" placeholder="06 12345678" value={a.phone} onChange={(e) => setA((x) => ({ ...x, phone: e.target.value }))} aria-invalid={!!velden.phone || undefined} />
              {velden.phone && <span className="mt-1 block text-[12px] text-destructive">{velden.phone}</span>}
            </label>
            <label className="block">
              <span className={label}>
                Bedrijf <span className="font-normal text-ink-subtle">(optioneel)</span>
              </span>
              <input className={veld} autoComplete="organization" value={a.company} onChange={(e) => setA((x) => ({ ...x, company: e.target.value }))} />
            </label>
            {!a.situations.some((s) => s !== "Ik begin vanaf nul") && (
              <label className="block sm:col-span-2">
                <span className={label}>
                  Huidige website <span className="font-normal text-ink-subtle">(optioneel)</span>
                </span>
                <input className={veld} inputMode="url" placeholder="www.jouwbedrijf.nl" value={a.siteUrl} onChange={(e) => setA((x) => ({ ...x, siteUrl: e.target.value }))} />
              </label>
            )}
            <label className="block sm:col-span-2">
              <span className={label}>
                Over je project <span className="font-normal text-ink-subtle">(optioneel)</span>
              </span>
              <textarea
                className={`${veld} h-auto min-h-[96px] resize-y py-3`}
                rows={3}
                value={a.message}
                onChange={(e) => setA((x) => ({ ...x, message: e.target.value }))}
                placeholder="Wat je verkoopt, voor wie, en wat de website of campagne moet opleveren."
              />
            </label>
          </div>

          <div className="mt-6">
            <Samenvatting a={a} pakket={pakket} onGa={naar} />
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={a.newsletter} onChange={(e) => setA((x) => ({ ...x, newsletter: e.target.checked }))} className="peer sr-only" />
            <span
              aria-hidden
              className="mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[6px] border border-line-strong bg-surface transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-page peer-focus-visible:ring-2 peer-focus-visible:ring-brand/50"
            >
              {a.newsletter && <Check className="h-3 w-3" strokeWidth={3} />}
            </span>
            <span className="text-[12.5px] leading-relaxed text-ink-muted">Stuur me af en toe tips, cases en acties. Afmelden kan altijd met één klik.</span>
          </label>

          {knop}
          <p className="mt-3 text-center text-[11.5px] leading-relaxed text-ink-subtle">
            We gebruiken je gegevens alleen voor je aanvraag.{" "}
            <a href={BUREAU.privacy} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-ink">
              Privacybeleid
            </a>
          </p>
        </form>
      )}
      <Vertrouwen />
    </div>
  );

  const kop = (
    <div className={cn(dialog && "border-b border-line/70 px-4 pb-4 pt-3 sm:px-6 sm:pt-4")}>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <button
          type="button"
          onClick={terug}
          aria-label="Vorige vraag"
          tabIndex={index === 0 ? -1 : undefined}
          className={cn(
            "grid h-9 w-9 place-items-center justify-self-start rounded-full text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink",
            index === 0 && "pointer-events-none opacity-0",
          )}
        >
          <ArrowLeft className="h-[18px] w-[18px]" aria-hidden />
        </button>
        <Wordmark className="text-[1.2rem] text-ink" />
        <div className="flex items-center gap-1.5 justify-self-end">
          <span className="min-w-9 text-right text-[12px] font-medium text-ink-subtle tabular-nums">
            {index + 1}/{STEPS.length}
          </span>
          {dialog && <SluitKnop onClose={onClose} inline />}
        </div>
      </div>
      <div className="mx-auto mt-3 max-w-[520px]">
        <Progress current={step.group} />
      </div>
    </div>
  );

  if (dialog) {
    return (
      <div data-wizard className="flex h-full min-h-0 flex-col">
        {kop}
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-10 pt-8 sm:px-8 sm:pt-10">
          <div className="mx-auto w-full max-w-[520px]">
            {pakket && <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Aanvraag · {pakket}</p>}
            {vraag}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div data-wizard className="mx-auto w-full max-w-[620px]">
      <div className="card relative px-5 pb-8 pt-5 sm:px-10 sm:pb-12 sm:pt-7">
        {kop}
        <div className="mx-auto mt-9 max-w-[520px]">
          {pakket && <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Aanvraag · {pakket}</p>}
          {vraag}
        </div>
      </div>
    </div>
  );
}

function SluitKnop({ onClose, inline }: { onClose?: () => void; inline?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Venster sluiten (je keuzes blijven bewaard)"
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-muted transition-colors hover:bg-surface-sunken hover:text-ink",
        !inline && "absolute right-4 top-4",
      )}
    >
      <X className="h-[18px] w-[18px]" aria-hidden />
    </button>
  );
}

export type { OffertePreset };
