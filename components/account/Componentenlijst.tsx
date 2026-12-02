"use client";

/**
 * components/account/Componentenlijst.tsx
 *
 * Alle componenten in het ledendashboard: zoeken, filteren op categorie en
 * op "Favorieten" of "Nieuw", en met één klik een ster geven. Favorieten gaan
 * naar het account (Stripe-klant), of bij een beheerder zonder lid naar deze
 * browser. Onderaan: een component aanvragen dat er nog niet is.
 */

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Loader2, Search, Send, Star } from "lucide-react";

import { CATEGORIEEN, type CategorieSlug } from "@/lib/bibliotheek-categorieen";
import { cn } from "@/lib/utils";

import { CATEGORIE_ICOON, type SlimOnderdeel } from "./Onderdelen";

type Filter = "alle" | "favorieten" | "nieuw";
const LOKAAL = "reactly-favorieten";

export default function Componentenlijst({
  onderdelen,
  favorieten: start,
  klant,
  opAccount,
}: {
  onderdelen: SlimOnderdeel[];
  favorieten: string[];
  /** Beheerder die een lid bekijkt: het lid. */
  klant?: string | null;
  /** Favorieten staan in het account (anders in deze browser). */
  opAccount: boolean;
}) {
  const [favorieten, setFavorieten] = React.useState<string[]>(start);
  const [zoek, setZoek] = React.useState("");
  const [filter, setFilter] = React.useState<Filter>("alle");
  const [categorie, setCategorie] = React.useState<CategorieSlug | null>(null);
  const [melding, setMelding] = React.useState<string | null>(null);
  // Wijzigingen na elkaar versturen: anders overschrijven snelle klikken elkaar.
  const rij = React.useRef<Promise<unknown>>(Promise.resolve());
  const wachtend = React.useRef(0);

  React.useEffect(() => {
    if (opAccount) return;
    try {
      const ruw = JSON.parse(localStorage.getItem(LOKAAL) ?? "[]");
      if (Array.isArray(ruw)) setFavorieten(ruw.filter((s): s is string => typeof s === "string"));
    } catch {
      /* geen opslag: dan zonder */
    }
  }, [opAccount]);

  const wissel = async (slug: string) => {
    const aan = !favorieten.includes(slug);
    const volgende = aan ? [...favorieten, slug] : favorieten.filter((s) => s !== slug);
    setFavorieten(volgende);
    setMelding(null);
    if (!opAccount) {
      try {
        localStorage.setItem(LOKAAL, JSON.stringify(volgende));
      } catch {
        /* negeren */
      }
      return;
    }
    wachtend.current += 1;
    rij.current = rij.current.then(async () => {
      try {
        const r = await fetch("/api/account/favorieten", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug, aan, klant }),
        });
        const d = await r.json().catch(() => null);
        if (!r.ok) throw new Error(d?.message ?? "Opslaan lukte even niet.");
        // Alleen de laatste reactie bepaalt de stand; tussendoor blijft de directe weergave staan.
        if (wachtend.current === 1 && Array.isArray(d?.favorieten)) setFavorieten(d.favorieten);
      } catch (e) {
        setFavorieten((nu) => (aan ? nu.filter((s) => s !== slug) : [...nu, slug]));
        setMelding(e instanceof Error ? e.message : "Opslaan lukte even niet.");
      } finally {
        wachtend.current -= 1;
      }
    });
  };

  const q = zoek.trim().toLowerCase();
  const lijst = onderdelen.filter((o) => {
    if (filter === "favorieten" && !favorieten.includes(o.slug)) return false;
    if (filter === "nieuw" && !o.nieuw) return false;
    if (categorie && o.categorie !== categorie) return false;
    if (!q) return true;
    return [o.titel, o.kort, ...o.trefwoorden].some((t) => t.toLowerCase().includes(q));
  });

  const tabs: { id: Filter; label: string; aantal: number }[] = [
    { id: "alle", label: "Alle", aantal: onderdelen.length },
    { id: "favorieten", label: "Favorieten", aantal: favorieten.length },
    { id: "nieuw", label: "Nieuw", aantal: onderdelen.filter((o) => o.nieuw).length },
  ];

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Filter" className="inline-flex w-fit rounded-full border border-line bg-surface p-1">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={filter === t.id}
              onClick={() => setFilter(t.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors",
                filter === t.id ? "bg-ink text-page" : "text-ink-muted hover:text-ink",
              )}
            >
              {t.label}
              <span className={cn("text-[10.5px] tabular-nums", filter === t.id ? "text-page/70" : "text-ink-subtle")}>{t.aantal}</span>
            </button>
          ))}
        </div>
        <label className="relative block w-full lg:w-72">
          <span className="sr-only">Zoek een component</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-subtle" aria-hidden />
          <input
            type="search"
            value={zoek}
            onChange={(e) => setZoek(e.target.value)}
            placeholder="Zoek op naam of effect…"
            className="w-full rounded-full border border-line bg-surface py-2.5 pl-10 pr-4 text-[13px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-subtle focus:border-line-strong focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.12)]"
          />
        </label>
      </div>

      <div className="scrollbar-hide -mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-1">
        <button
          type="button"
          onClick={() => setCategorie(null)}
          className={cn("shrink-0 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors", !categorie ? "border-ink bg-ink text-page" : "border-line text-ink-muted hover:text-ink")}
        >
          Alle categorieën
        </button>
        {CATEGORIEEN.map((c) => {
          const Icoon = CATEGORIE_ICOON[c.slug];
          return (
            <button
              key={c.slug}
              type="button"
              onClick={() => setCategorie(categorie === c.slug ? null : c.slug)}
              className={cn(
                "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors",
                categorie === c.slug ? "border-ink bg-ink text-page" : "border-line text-ink-muted hover:text-ink",
              )}
            >
              <Icoon className="h-3.5 w-3.5" aria-hidden />
              {c.titel}
            </button>
          );
        })}
      </div>

      {melding && (
        <p role="alert" className="mt-4 text-[12px] text-red-600 dark:text-red-400">
          {melding}
        </p>
      )}
      {!opAccount && <p className="mt-4 text-[11.5px] text-ink-subtle">Je favorieten worden in deze browser bewaard.</p>}

      {lijst.length ? (
        <ul className="mt-5 grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {lijst.map((o) => {
            const Icoon = CATEGORIE_ICOON[o.categorie];
            const fav = favorieten.includes(o.slug);
            return (
              <li
                key={o.slug}
                style={{ ["--tone" as string]: o.toon }}
                className="group relative flex items-start gap-3.5 overflow-hidden rounded-2xl border border-line bg-surface p-4 transition-[border-color,box-shadow] duration-500 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_24px_50px_-36px_rgb(var(--tone)/0.8)]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgb(var(--tone)/0.25)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.2),rgb(var(--tone)/0.05))] text-[rgb(var(--tone))]">
                  <Icoon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <Link href={`/componenten/${o.slug}`} className="text-[13.5px] font-semibold text-ink after:absolute after:inset-0 after:content-['']">
                      {o.titel}
                    </Link>
                    {o.nieuw && <span className="rounded-full bg-emerald-500/12 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-emerald-700 dark:text-emerald-300">Nieuw</span>}
                    {o.toegang === "gratis" && <span className="rounded-full bg-ink/[0.06] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-ink-muted dark:bg-white/[0.08]">Gratis</span>}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[12px] leading-relaxed text-ink-muted">{o.kort}</span>
                  <span className="relative z-10 mt-3 flex items-center gap-3 text-[11.5px] font-medium">
                    <Link href={`/componenten/${o.slug}#installatie`} className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink">
                      <Code2 className="h-3.5 w-3.5" aria-hidden />
                      Code
                    </Link>
                    <Link href={`/componenten/${o.slug}`} className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink">
                      Voorbeeld
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => wissel(o.slug)}
                  aria-pressed={fav}
                  aria-label={fav ? `${o.titel} uit je favorieten halen` : `${o.titel} als favoriet bewaren`}
                  className={cn(
                    "relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-300 active:scale-90",
                    fav ? "border-amber-400/50 bg-amber-400/15 text-amber-500" : "border-line text-ink-subtle hover:border-line-strong hover:text-ink",
                  )}
                >
                  <Star className={cn("h-4 w-4", fav && "fill-current")} aria-hidden />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="mt-6 rounded-2xl border border-dashed border-line px-5 py-8 text-center text-[13px] text-ink-muted">
          {filter === "favorieten" && !favorieten.length ? "Nog geen favorieten: geef een component een ster." : "Niets gevonden. Probeer een ander woord of filter."}
        </p>
      )}
    </div>
  );
}

/** Een component aanvragen dat er nog niet is: wordt een bericht in de draad. */
export function ComponentVerzoek({ klant }: { klant?: string | null }) {
  const [tekst, setTekst] = React.useState("");
  const [staat, setStaat] = React.useState<"rust" | "bezig" | "klaar" | "fout">("rust");
  const [melding, setMelding] = React.useState("");

  const verstuur = async (e: React.FormEvent) => {
    e.preventDefault();
    setStaat("bezig");
    try {
      const r = await fetch("/api/account/berichten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tekst, soort: "verzoek", klant }),
      });
      const d = await r.json().catch(() => null);
      if (!r.ok) throw new Error(d?.message ?? "Versturen lukte niet.");
      setStaat("klaar");
      setTekst("");
    } catch (err) {
      setMelding(err instanceof Error ? err.message : "Versturen lukte niet.");
      setStaat("fout");
    }
  };

  return (
    <form onSubmit={verstuur} className="relative overflow-hidden rounded-[1.4rem] border border-line bg-surface p-5">
      <span aria-hidden className="pointer-events-none absolute -right-12 -top-16 h-40 w-40 rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.14),transparent)]" />
      <p className="text-[14px] font-semibold text-ink">Mis je een component?</p>
      <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">Beschrijf wat je zoekt. Leden bepalen mee wat we hierna bouwen.</p>
      {staat === "klaar" ? (
        <p role="status" className="mt-4 rounded-xl bg-emerald-500/10 px-3.5 py-3 text-[12.5px] text-emerald-700 dark:text-emerald-300">
          Bedankt! Je verzoek staat in je berichten; we laten weten wat we ermee doen.
        </p>
      ) : (
        <>
          <label className="mt-4 block">
            <span className="sr-only">Welk component zoek je?</span>
            <textarea
              required
              minLength={2}
              maxLength={1500}
              rows={3}
              value={tekst}
              onChange={(e) => setTekst(e.target.value)}
              placeholder="Bijvoorbeeld: een prijstabel met een schakelaar maand/jaar en een uitgelichte kolom."
              className="w-full resize-none rounded-xl border border-line bg-page px-3.5 py-3 text-[13px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-subtle focus:border-line-strong focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.12)]"
            />
          </label>
          <button type="submit" disabled={staat === "bezig"} className="btn btn-primary btn-sm mt-3 w-full disabled:opacity-70">
            {staat === "bezig" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
            Vraag het aan
          </button>
          {staat === "fout" && (
            <p role="alert" className="mt-2 text-[12px] text-red-600 dark:text-red-400">
              {melding}
            </p>
          )}
        </>
      )}
    </form>
  );
}
