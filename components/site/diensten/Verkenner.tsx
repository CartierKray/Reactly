"use client";

/**
 * components/site/diensten/Verkenner.tsx
 *
 * De dienstverkenner: links de negen diensten (op telefoon een rij om door
 * te vegen), rechts de gekozen dienst groot uitgelicht. Met het bewegende
 * beeld van de homepage, de belofte, wat je krijgt, hoe we het aanpakken,
 * waar de prijs begint en twee wegen verder: een offerte voor precies die
 * dienst, of een gratis adviesgesprek (vult de snelle aanvraag bovenaan in).
 *
 * /diensten#seo (megamenu, footer) kiest meteen die dienst; elke dienstknop
 * draagt het anker. Alle diensten staan in de HTML, voor zoekmachines.
 */

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";

import { DienstVisual } from "../home/DienstVisuals";
import { KIES_DIENST } from "./SnelleAanvraag";
import { SERVICES, euro } from "@/lib/content";
import { DIENST_DETAILS, HOOFDSTUKKEN } from "@/lib/diensten";
import { dienstHref } from "@/lib/landing";
import { offerteHref } from "@/lib/offerte";
import { cn } from "@/lib/utils";

type Filter = "alle" | (typeof HOOFDSTUKKEN)[number]["id"];

const nummer = (id: string) => String(SERVICES.findIndex((s) => s.id === id) + 1).padStart(2, "0");

export function Verkenner() {
  const [actief, setActief] = React.useState<string>(SERVICES[0].id);
  const [filter, setFilter] = React.useState<Filter>("alle");
  const paneel = React.useRef<HTMLDivElement>(null);

  // Een anker in de adresbalk (#seo) kiest die dienst.
  React.useEffect(() => {
    const lees = () => {
      const id = window.location.hash.slice(1);
      if (DIENST_DETAILS[id]) {
        setActief(id);
        setFilter("alle");
      }
    };
    lees();
    window.addEventListener("hashchange", lees);
    return () => window.removeEventListener("hashchange", lees);
  }, []);

  const kies = (id: string) => {
    setActief(id);
    window.history.replaceState(null, "", `#${id}`);
    // Op telefoon en tablet staat het paneel onder de lijst: schuif ernaartoe.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => paneel.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  const advies = (id: string) => {
    window.dispatchEvent(new CustomEvent(KIES_DIENST, { detail: id }));
    document.getElementById("snel-advies")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const lijst = SERVICES.filter((s) => filter === "alle" || DIENST_DETAILS[s.id]?.hoofdstuk === filter);

  return (
    <div>
      <div role="radiogroup" aria-label="Hoofdstuk" className="mx-auto flex w-full max-w-xl flex-wrap justify-center gap-1 rounded-2xl border border-line bg-surface-sunken p-1">
        {[{ id: "alle" as const, label: "Alle diensten" }, ...HOOFDSTUKKEN].map((h) => (
          <button
            key={h.id}
            type="button"
            role="radio"
            aria-checked={filter === h.id}
            onClick={() => {
              setFilter(h.id);
              const eerste = SERVICES.find((s) => h.id === "alle" || DIENST_DETAILS[s.id]?.hoofdstuk === h.id);
              if (eerste && h.id !== "alle") setActief(eerste.id);
            }}
            className={cn(
              "flex-1 rounded-xl px-3 py-2 text-[12px] font-semibold transition-all duration-300",
              filter === h.id ? "bg-surface text-ink shadow-card" : "text-ink-muted hover:text-ink",
            )}
          >
            {h.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8">
        {/* De diensten */}
        <ul role="tablist" aria-label="Diensten" aria-orientation="vertical" className="scrollbar-hide -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0">
          {lijst.map((s) => {
            const d = DIENST_DETAILS[s.id];
            const aan = s.id === actief;
            return (
              <li key={s.id} className="shrink-0 lg:shrink">
                <button
                  id={s.id}
                  type="button"
                  role="tab"
                  aria-selected={aan}
                  aria-controls="dienst-paneel"
                  onClick={() => kies(s.id)}
                  style={{ ["--tone" as string]: d.toon }}
                  className={cn(
                    "group relative flex w-[15.5rem] scroll-mt-28 items-center gap-3 overflow-hidden rounded-2xl border p-3 text-left transition-all duration-500 ease-premium lg:w-full",
                    aan
                      ? "border-[rgb(var(--tone)/0.5)] bg-surface shadow-[0_18px_40px_-22px_rgb(var(--tone)/0.85)]"
                      : "border-line bg-surface/60 hover:border-[rgb(var(--tone)/0.35)] hover:bg-surface",
                  )}
                >
                  {aan && <span aria-hidden className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-[rgb(var(--tone))] shadow-[0_0_12px_rgb(var(--tone))]" />}
                  <span
                    className={cn(
                      "grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgb(var(--tone)/0.25)] text-[rgb(var(--tone))] transition-transform duration-500 ease-premium",
                      aan ? "scale-105 bg-[rgb(var(--tone)/0.18)]" : "bg-[rgb(var(--tone)/0.1)] group-hover:scale-105",
                    )}
                  >
                    <s.icon className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-subtle">{nummer(s.id)}</span>
                    <span className="block truncate text-[14px] font-semibold tracking-[-0.01em] text-ink">{s.title}</span>
                    <span className="block truncate text-[11.5px] text-ink-muted">{s.short}</span>
                  </span>
                  <ArrowRight
                    className={cn("h-4 w-4 shrink-0 transition-all duration-500 ease-premium", aan ? "translate-x-0 text-[rgb(var(--tone))] opacity-100" : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60")}
                    aria-hidden
                  />
                </button>
              </li>
            );
          })}
        </ul>

        {/* De gekozen dienst, groot */}
        <div ref={paneel} id="dienst-paneel" role="tabpanel" aria-labelledby={actief} className="min-w-0 scroll-mt-24">
          {SERVICES.map((s) => {
            const d = DIENST_DETAILS[s.id];
            const aan = s.id === actief;
            return (
              <article
                key={s.id}
                hidden={!aan}
                style={{ ["--tone" as string]: d.toon }}
                className="enter group relative overflow-hidden rounded-[2rem] border border-[rgb(var(--tone)/0.28)] bg-surface shadow-[0_50px_110px_-60px_rgb(var(--tone)/0.8)]"
              >
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_55%_at_50%_0%,rgb(var(--tone)/0.14),transparent_70%)]" />

                {/* Het beeld, als een product op een podium */}
                <div className="relative grid min-h-[18rem] place-items-center overflow-hidden border-b border-line px-4 py-8 md:min-h-[21rem]">
                  <div aria-hidden className="bg-grid mask-radial absolute inset-0 opacity-50" />
                  <div aria-hidden className="absolute left-1/2 top-1/2 h-72 w-[80%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgb(var(--tone)/0.3),transparent)]" />
                  {aan && (
                    <div className="relative h-[250px] w-full max-w-[440px] rounded-[1.5rem] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.6)] md:h-[270px]">
                      <DienstVisual id={s.id} />
                    </div>
                  )}
                  <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-muted backdrop-blur">
                    <span className="tabular-nums text-[rgb(var(--tone))]">{nummer(s.id)}</span>
                    {HOOFDSTUKKEN.find((h) => h.id === d.hoofdstuk)?.label}
                  </span>
                </div>

                <div className="relative p-6 md:p-9">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="max-w-2xl">
                      <h3 className="text-[2rem] font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-[2.6rem]">{s.title}</h3>
                      <p className="mt-3 text-[16px] font-medium leading-snug text-ink md:text-[18px]">{d.belofte}</p>
                      <p className="mt-3 text-[14px] leading-relaxed text-ink-muted">{s.description}</p>
                    </div>
                  </div>

                  <div className="mt-8 grid gap-8 md:grid-cols-[1.25fr_1fr]">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Wat je krijgt</p>
                      <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                        {d.levert.map((punt) => (
                          <li key={punt} className="flex items-start gap-2.5 text-[13.5px] text-ink">
                            <span className="mt-px grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[rgb(var(--tone)/0.14)] text-[rgb(var(--tone))]">
                              <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                            </span>
                            {punt}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Zo pakken we het aan</p>
                      <ol className="relative mt-4 space-y-4 before:absolute before:bottom-3 before:left-[13px] before:top-3 before:w-px before:bg-[linear-gradient(rgb(var(--tone)/0.5),hsl(var(--border)))]">
                        {d.stappen.map(([titel, tekst], i) => (
                          <li key={titel} className="relative flex gap-3.5">
                            <span className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full border border-[rgb(var(--tone)/0.35)] bg-surface text-[11px] font-semibold text-[rgb(var(--tone))] shadow-card">
                              {i + 1}
                            </span>
                            <span className="pt-0.5">
                              <span className="block text-[13.5px] font-semibold text-ink">{titel}</span>
                              <span className="block text-[12.5px] leading-relaxed text-ink-muted">{tekst}</span>
                            </span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <ul className="mt-7 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line bg-surface-sunken px-2.5 py-1 text-[11px] font-medium text-ink-muted">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-line bg-surface-sunken/70 p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">{d.vanaf ? "Vanaf" : "Prijs"}</p>
                      <p className="mt-1 flex items-baseline gap-2">
                        <span className="text-[2rem] font-semibold leading-none tracking-[-0.03em] text-ink">{d.vanaf ? euro(d.vanaf) : "Op maat"}</span>
                        <span className="text-[12px] text-ink-subtle">{d.vanaf ? `excl. btw · ${d.prijsNoot}` : "na een gratis gesprek"}</span>
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      <Link href={offerteHref({ services: [s.id] })} data-bron={`Diensten: ${s.title}`} className="btn btn-primary group/knop">
                        Vraag een offerte aan
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/knop:-translate-y-0.5 group-hover/knop:translate-x-0.5" aria-hidden />
                      </Link>
                      <button type="button" onClick={() => advies(s.id)} className="btn btn-outline">
                        <MessageCircle className="h-4 w-4" aria-hidden />
                        Gratis adviesgesprek
                      </button>
                    </div>
                  </div>
                  <Link href={dienstHref(s.id)} className="group/meer mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-muted transition-colors hover:text-ink">
                    Alles over {s.title.toLowerCase()}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/meer:-translate-y-0.5 group-hover/meer:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
