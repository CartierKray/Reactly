/**
 * components/account/Upsell.tsx  (Server Component)
 *
 * "Laat Reactly het bouwen": de diensten van Reactly voor leden, met de
 * aanvraag (pakket en dienst al gekozen) en de herkomst "All Access-dashboard"
 * zodat sales weet dat het om een lid gaat.
 */

import Link from "next/link";
import { ArrowRight, Bot, Rocket, Target } from "lucide-react";

import { offerteHref } from "@/lib/offerte";
import { euro } from "@/lib/content";

const AANBOD = [
  {
    icon: Rocket,
    toon: "14 165 233",
    titel: "Laat je website bouwen",
    tekst: "Met deze componenten, op maat ontworpen en gebouwd door het team dat ze maakte.",
    prijs: "vanaf " + euro(499),
    href: offerteHref({ pakket: "Start", services: ["webdesign", "development"] }),
  },
  {
    icon: Bot,
    toon: "139 92 246",
    titel: "AI-chatbot op je site",
    tekst: "Getraind op jouw content, beantwoordt vragen en haalt dag en nacht leads binnen.",
    prijs: "vanaf " + euro(349),
    href: offerteHref({ pakket: "AI-chatbot", services: ["ai"] }),
  },
  {
    icon: Target,
    toon: "245 158 11",
    titel: "Ads die leads opleveren",
    tekst: "Google en Meta Ads met conversietracking, opgezet en doorlopend geoptimaliseerd.",
    prijs: "vanaf " + euro(950),
    href: offerteHref({ pakket: "Ads Accelerator", services: ["advertising"] }),
  },
];

export default function Upsell({ titel = "Laat Reactly het bouwen" }: { titel?: string }) {
  return (
    <section aria-labelledby="upsell-titel">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 id="upsell-titel" className="text-[1.05rem] font-semibold tracking-[-0.01em] text-ink">
            {titel}
          </h2>
          <p className="mt-1 text-[12.5px] text-ink-muted">Geen tijd om zelf te bouwen? Ons team pakt het op, met jouw lidmaatschap als startpunt.</p>
        </div>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {AANBOD.map(({ icon: Icon, toon, titel: t, tekst, prijs, href }) => (
          <Link
            key={t}
            href={href}
            data-bron="All Access-dashboard"
            style={{ ["--tone" as string]: toon }}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-[border-color,box-shadow,transform] duration-500 ease-premium hover:-translate-y-0.5 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_28px_60px_-36px_rgb(var(--tone)/0.85)]"
          >
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-[radial-gradient(90%_100%_at_50%_0%,rgb(var(--tone)/0.12),transparent_70%)]" />
            <span className="relative grid h-10 w-10 place-items-center rounded-xl border border-[rgb(var(--tone)/0.25)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.2),rgb(var(--tone)/0.05))] text-[rgb(var(--tone))]">
              <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden />
            </span>
            <span className="relative mt-4 text-[14px] font-semibold text-ink">{t}</span>
            <span className="relative mt-1.5 flex-1 text-[12.5px] leading-relaxed text-ink-muted">{tekst}</span>
            <span className="relative mt-4 flex items-center justify-between text-[12px]">
              <span className="font-medium text-ink">{prijs}</span>
              <span className="inline-flex items-center gap-1 font-medium text-ink-muted transition-colors group-hover:text-ink">
                Aanvragen
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
