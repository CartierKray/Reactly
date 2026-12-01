"use client";

/**
 * components/site/diensten/SnelleAanvraag.tsx
 *
 * "Gratis adviesgesprek": de snelle aanvraag bovenaan de dienstenpagina.
 * Naam, mail, telefoon en bedrijf, met welke diensten, het budget, wanneer je
 * wilt starten en hoe je benaderd wilt worden. Gaat als offerteaanvraag via
 * submitLead → /api/leads (dezelfde route als de wizard: mail naar het team,
 * bevestiging aan de klant, conversie na toestemming).
 *
 * Een knop "Gratis adviesgesprek" elders op de pagina stuurt het event
 * KIES_DIENST: die dienst staat dan alvast aangevinkt.
 */

import * as React from "react";
import { ArrowRight, Check, Loader2, Lock, Mail, MessageCircle, Phone } from "lucide-react";

import { SERVICES } from "@/lib/content";
import { BUDGETTEN, CONTACTVOORKEUREN, DIENST_DETAILS, STARTMOMENTEN } from "@/lib/diensten";
import { submitLead, toFieldErrorMap } from "@/lib/leads/client";
import { cn } from "@/lib/utils";

export const KIES_DIENST = "reactly:kies-dienst";

const VOORKEUR_ICOON = { Bellen: Phone, Mailen: Mail, WhatsApp: MessageCircle } as const;

function Veld({ label, fout, children }: { label: string; fout?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55">{label}</span>
      {children}
      {fout && <span className="mt-1 block text-[11.5px] text-red-300">{fout}</span>}
    </label>
  );
}

const INVOER =
  "w-full rounded-xl border border-white/12 bg-white/[0.06] px-3.5 py-2.5 text-[13.5px] text-white outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-white/35 focus:border-white/40 focus:shadow-[0_0_0_4px_rgb(255_255_255/0.06)]";

function Chip({ actief, onClick, toon, children }: { actief: boolean; onClick: () => void; toon?: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={actief}
      onClick={onClick}
      style={toon ? { ["--tone" as string]: toon } : undefined}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all duration-300",
        actief
          ? toon
            ? "border-[rgb(var(--tone)/0.7)] bg-[rgb(var(--tone)/0.2)] text-white shadow-[0_8px_20px_-10px_rgb(var(--tone)/0.9)]"
            : "border-white bg-white text-neutral-950"
          : "border-white/12 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white",
      )}
    >
      {toon && <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))]", actief && "shadow-[0_0_8px_rgb(var(--tone))]")} />}
      {children}
      {actief && !toon && <Check className="h-3 w-3" strokeWidth={3} aria-hidden />}
    </button>
  );
}

export function SnelleAanvraag({
  dienst,
  bron = "Dienstenpagina: gratis adviesgesprek",
  meerHref = "#aanvraag",
}: {
  /** Vooraf gekozen dienst (landingspagina's). */
  dienst?: string;
  /** Herkomst in de aanvraag, voor sales en de advertentie-attributie. */
  bron?: string;
  /** Waar "Vertel ons alvast meer" heen gaat na versturen. */
  meerHref?: string;
} = {}) {
  const [diensten, setDiensten] = React.useState<string[]>(dienst && DIENST_DETAILS[dienst] ? [dienst] : []);
  const [budget, setBudget] = React.useState("");
  const [start, setStart] = React.useState("");
  const [voorkeur, setVoorkeur] = React.useState<string>(CONTACTVOORKEUREN[0]);
  const [fouten, setFouten] = React.useState<Record<string, string>>({});
  const [melding, setMelding] = React.useState<string | null>(null);
  const [status, setStatus] = React.useState<"rust" | "bezig" | "klaar">("rust");
  const [naam, setNaam] = React.useState("");
  const geopend = React.useRef(Date.now());

  React.useEffect(() => {
    // Vooraf gekozen dienst: uit de adresbalk (?dienst=seo) of van een knop op de pagina.
    const uitUrl = new URLSearchParams(window.location.search).get("dienst");
    if (uitUrl && DIENST_DETAILS[uitUrl]) setDiensten([uitUrl]);
    const kies = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      if (DIENST_DETAILS[id]) setDiensten((d) => (d.includes(id) ? d : [...d, id]));
    };
    window.addEventListener(KIES_DIENST, kies);
    return () => window.removeEventListener(KIES_DIENST, kies);
  }, []);

  const wissel = (id: string) => setDiensten((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));

  const verstuur = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("bezig");
    setMelding(null);
    setFouten({});
    const antwoorden = [
      budget && { label: "Budget", value: budget },
      start && { label: "Wil starten", value: start },
      { label: "Contactvoorkeur", value: voorkeur },
    ].filter(Boolean) as { label: string; value: string }[];
    const resultaat = await submitLead({
      type: "offerte",
      name: String(f.get("naam") ?? ""),
      email: String(f.get("email") ?? ""),
      phone: String(f.get("telefoon") ?? ""),
      company: String(f.get("bedrijf") ?? ""),
      subject: "Gratis adviesgesprek",
      services: diensten.map((id) => SERVICES.find((s) => s.id === id)?.title ?? id),
      answers: antwoorden,
      website: String(f.get("website") ?? ""),
      startedAt: geopend.current,
      consentMarketing: f.get("tips") === "on",
      extra: { Bron: bron },
    });
    if (resultaat.ok) {
      setNaam(String(f.get("naam") ?? "").split(" ")[0]);
      setStatus("klaar");
      return;
    }
    setFouten(toFieldErrorMap(resultaat.errors));
    setMelding(resultaat.message);
    setStatus("rust");
  };

  if (status === "klaar") {
    return (
      <div role="status" className="flex min-h-[420px] flex-col items-center justify-center p-8 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-300 shadow-[0_0_0_10px_rgb(52_211_153/0.06),0_20px_50px_-15px_rgb(52_211_153/0.6)]">
          <Check className="h-8 w-8" strokeWidth={2.6} aria-hidden />
        </span>
        <p className="mt-6 text-[1.5rem] font-semibold tracking-[-0.02em]">Bedankt{naam ? `, ${naam}` : ""}!</p>
        <p className="mt-2 max-w-xs text-[13.5px] leading-relaxed text-white/65">
          We nemen binnen 24 uur contact met je op{voorkeur ? ` (${voorkeur.toLowerCase()})` : ""}. Je krijgt ook een bevestiging per mail.
        </p>
        <a href={meerHref} className="btn btn-glass btn-sm mt-7">
          Vertel ons alvast meer
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={verstuur} noValidate className="relative grid gap-4 p-5 sm:p-7">
      <div>
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/50">Gratis en vrijblijvend</p>
        <h2 className="mt-1.5 text-[1.45rem] font-semibold leading-tight tracking-[-0.02em]">Plan je gratis adviesgesprek</h2>
        <p className="mt-1.5 text-[12.5px] text-white/60">Binnen 24 uur hoor je van ons, met een eerlijk advies over wat jou het meest oplevert.</p>
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="pointer-events-none absolute left-[-9999px] h-0 w-0 opacity-0" />

      <div className="grid gap-3 sm:grid-cols-2">
        <Veld label="Naam" fout={fouten.name}>
          <input name="naam" required autoComplete="name" placeholder="Jouw naam" className={INVOER} />
        </Veld>
        <Veld label="E-mail" fout={fouten.email}>
          <input name="email" type="email" required autoComplete="email" inputMode="email" placeholder="jij@bedrijf.nl" className={INVOER} />
        </Veld>
        <Veld label="Telefoon (optioneel)" fout={fouten.phone}>
          <input name="telefoon" type="tel" autoComplete="tel" inputMode="tel" placeholder="06 12 34 56 78" className={INVOER} />
        </Veld>
        <Veld label="Bedrijf (optioneel)">
          <input name="bedrijf" autoComplete="organization" placeholder="Naam van je bedrijf" className={INVOER} />
        </Veld>
      </div>

      <fieldset>
        <legend className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55">Waar kunnen we je mee helpen?</legend>
        <div className="flex flex-wrap gap-1.5">
          {SERVICES.map((s) => (
            <Chip key={s.id} actief={diensten.includes(s.id)} onClick={() => wissel(s.id)} toon={DIENST_DETAILS[s.id]?.toon}>
              {s.title}
            </Chip>
          ))}
        </div>
        {fouten.services && <p className="mt-1.5 text-[11.5px] text-red-300">{fouten.services}</p>}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset>
          <legend className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55">Budget</legend>
          <div className="flex flex-wrap gap-1.5">
            {BUDGETTEN.map((b) => (
              <Chip key={b} actief={budget === b} onClick={() => setBudget(budget === b ? "" : b)}>
                {b}
              </Chip>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55">Wanneer wil je starten?</legend>
          <div className="flex flex-wrap gap-1.5">
            {STARTMOMENTEN.map((m) => (
              <Chip key={m} actief={start === m} onClick={() => setStart(start === m ? "" : m)}>
                {m}
              </Chip>
            ))}
          </div>
        </fieldset>
      </div>

      <fieldset>
        <legend className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/55">Hoe wil je dat we contact opnemen?</legend>
        <div role="radiogroup" className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-black/25 p-1">
          {CONTACTVOORKEUREN.map((v) => {
            const Icoon = VOORKEUR_ICOON[v as keyof typeof VOORKEUR_ICOON];
            return (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={voorkeur === v}
                onClick={() => setVoorkeur(v)}
                className={cn(
                  "inline-flex items-center justify-center gap-1.5 rounded-lg py-2 text-[12px] font-semibold transition-all duration-300",
                  voorkeur === v ? "bg-white text-neutral-950 shadow-[0_6px_16px_-8px_rgb(0_0_0/0.6)]" : "text-white/60 hover:text-white",
                )}
              >
                <Icoon className="h-3.5 w-3.5" aria-hidden />
                {v}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="flex items-start gap-2.5 text-[12px] leading-snug text-white/60">
        <input type="checkbox" name="tips" className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/30 bg-transparent accent-white" />
        Stuur me af en toe tips en acties (je kunt je altijd afmelden).
      </label>

      {melding && (
        <p role="alert" className="rounded-xl bg-red-500/10 px-3.5 py-2.5 text-[12px] text-red-300">
          {melding}
        </p>
      )}

      <button type="submit" disabled={status === "bezig"} className="btn btn-primary btn-lg group w-full disabled:opacity-70">
        {status === "bezig" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
        Vraag gratis advies aan
        {status !== "bezig" && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-[11px] text-white/45">
        <Lock className="h-3 w-3" aria-hidden />
        We gebruiken je gegevens alleen voor dit gesprek.
      </p>
    </form>
  );
}
