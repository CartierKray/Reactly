"use client";

/**
 * components/site/home/ServiceGallery.tsx
 *
 * Alle negen dienstkaarten in hun eigen kleuren, beelden, gloed en zwevende
 * labels, met de tegels "Niet zeker wat je nodig hebt?", de gratis
 * website-scan en de ervaringen, in beweging zoals "Zij gingen u voor" op
 * BeterLease: kolommen die bij het scrollen elk op hun eigen tempo omhoog
 * schuiven. Ze beginnen verspringend en komen onderaan precies op één lijn uit;
 * de laatste tegel van elke kolom rekt mee, dus er blijft geen gat aan de
 * zijkanten.
 *
 *  - laptop en desktop: drie kolommen; tablet: twee;
 *  - telefoon: een rij om door te vegen (met stippen), zonder parallax;
 *  - soepel nagestuurd (requestAnimationFrame), alleen in beeld, en niet bij
 *    "beweging verminderen".
 */

import * as React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Wand2 } from "lucide-react";

import { CubeStage } from "../CubeStage";
import { SwipeDots } from "../SwipeDots";
import Tilt from "../Tilt";
import { TrustpilotStars } from "../Trust";
import { MEDIA, ServiceCard } from "./ServiceMedia";
import { SERVICES } from "@/lib/content";
import { REVIEWS } from "@/lib/reviews";
import { order } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Indeling per kolom. "cta", "scan" en "ervaringen" zijn de extra tegels. */
const DRIE: string[][] = [
  ["webdesign", "advertising", "ecommerce", "scan"],
  ["development", "ai", "social", "cta"],
  ["seo", "branding", "conversie", "ervaringen"],
];
const TWEE: string[][] = [
  ["webdesign", "seo", "branding", "social", "conversie", "scan"],
  ["development", "advertising", "ai", "ecommerce", "cta", "ervaringen"],
];
/** Hoe ver elke kolom aan het begin lager staat (px); onderaan staan ze gelijk. */
const TEMPO_DRIE = [90, 230, 150];
const TEMPO_TWEE = [80, 190];
/** Webdesign en AI krijgen een hoger beeld (browser met telefoon, gesprek). */
const HOOG = new Set(["webdesign", "ai"]);

const byId = new Map(SERVICES.map((s) => [s.id, s]));
const MOBIEL = ["webdesign", "development", "seo", "advertising", "branding", "ai", "social", "ecommerce", "conversie", "cta", "scan", "ervaringen"];

export default function ServiceGallery() {
  const blokRef = React.useRef<HTMLDivElement>(null);
  const drieRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const tweeRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const rijRef = React.useRef<HTMLDivElement>(null);

  // Telefoon: alleen de tegels die in beeld zijn animeren. In de veegrij liepen
  // alle twaalf tegels tegelijk (ruim honderd animaties), ook die je niet ziet.
  React.useEffect(() => {
    const rij = rijRef.current;
    if (!rij || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((items) => {
      for (const e of items) (e.target as HTMLElement).toggleAttribute("data-stil", !e.isIntersecting);
    });
    Array.from(rij.children).forEach((tegel) => io.observe(tegel));
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = blokRef.current;
    if (!el) return;
    let raf = 0;
    let nu = 1;
    let doel = 1;
    let bezig = false;
    const zet = (refs: (HTMLDivElement | null)[], tempo: number[]) =>
      refs.forEach((kol, i) => {
        if (kol) kol.style.transform = `translate3d(0, ${(nu * tempo[i]).toFixed(1)}px, 0)`;
      });
    const tik = () => {
      nu += (doel - nu) * 0.1;
      zet(drieRefs.current, TEMPO_DRIE);
      zet(tweeRefs.current, TEMPO_TWEE);
      if (Math.abs(doel - nu) > 0.0005) raf = requestAnimationFrame(tik);
      else bezig = false;
    };
    const meet = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (r.bottom < -200 || r.top > vh + 200) return; // buiten beeld: niets doen
      // 1 = de galerij komt net in beeld, 0 = de onderkant staat in beeld (en verder).
      doel = Math.max(0, Math.min(1, (r.bottom - vh) / Math.max(1, r.height)));
      if (!bezig) {
        bezig = true;
        raf = requestAnimationFrame(tik);
      }
    };
    zet(drieRefs.current, TEMPO_DRIE);
    zet(tweeRefs.current, TEMPO_TWEE);
    meet();
    window.addEventListener("scroll", meet, { passive: true });
    window.addEventListener("resize", meet);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", meet);
      window.removeEventListener("resize", meet);
    };
  }, []);

  const tegel = (id: string, i: number, vul = false) => {
    if (id === "cta") return <CtaTegel key="cta" index={i} vul={vul} />;
    if (id === "scan") return <ScanTegel key="scan" index={i} vul={vul} />;
    if (id === "ervaringen") return <ErvaringenTegel key="ervaringen" index={i} vul={vul} />;
    return <ServiceCard key={id} service={byId.get(id)!} media={MEDIA[id]} index={i} tall={HOOG.has(id)} vul={vul} />;
  };

  return (
    <div ref={blokRef} className="mt-12 md:mt-16">
      {/* Laptop en desktop: drie kolommen op eigen tempo. */}
      <div className="hidden gap-5 lg:flex">
        {DRIE.map((kol, k) => (
          <div
            key={k}
            ref={(n) => {
              drieRefs.current[k] = n;
            }}
            className="flex min-w-0 flex-1 flex-col gap-5 will-change-transform"
          >
            {kol.map((id, i) => tegel(id, k * 4 + i, i === kol.length - 1))}
          </div>
        ))}
      </div>

      {/* Tablet: twee kolommen. */}
      <div className="hidden gap-4 md:flex lg:hidden">
        {TWEE.map((kol, k) => (
          <div
            key={k}
            ref={(n) => {
              tweeRefs.current[k] = n;
            }}
            className="flex min-w-0 flex-1 flex-col gap-4 will-change-transform"
          >
            {kol.map((id, i) => tegel(id, k * 6 + i, i === kol.length - 1))}
          </div>
        ))}
      </div>

      {/* Telefoon: een rij om door te vegen. */}
      <div ref={rijRef} className="swipe-row md:hidden" style={{ ["--swipe-w" as string]: "84%" }}>
        {MOBIEL.map((id, i) => tegel(id, i))}
      </div>
      <SwipeDots />
    </div>
  );
}

/** De diepe tegel met de bewegende kubus: de weg naar de aanvraag. */
function CtaTegel({ index, vul }: { index: number; vul: boolean }) {
  return (
    <Tilt className={cn("reveal-item", vul && "flex-1")} style={order(index)}>
      <Link
        href="/offerte"
        data-bron="Homepage diensten: niet zeker"
        className="deep noise group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-page p-7 text-white transition-[box-shadow,transform] duration-500 ease-premium hover:-translate-y-1 hover:shadow-[0_30px_80px_-30px_rgb(var(--glow-rgb)/0.55)]"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-24 h-80 w-80 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
          <div className="absolute -bottom-28 -left-16 h-72 w-72 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
          <div className="bg-grid mask-radial absolute inset-0 opacity-25" />
          <span className="absolute inset-0 opacity-0 transition-opacity duration-500 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgb(255_255_255/0.08),transparent_45%)] group-hover:opacity-100" />
        </div>
        <CubeStage className="absolute -right-12 -top-12 h-[280px] w-[280px]" zoom={0.55} />
        <p className="relative max-w-[52%] text-[10px] font-semibold uppercase leading-relaxed tracking-[0.24em] text-white/55">Niet zeker wat je nodig hebt?</p>
        <h3 className="relative mt-auto pt-16 text-[1.65rem] font-semibold leading-[1.1] tracking-[-0.02em]">Stel in 2 minuten je aanvraag samen</h3>
        <p className="relative mt-3 text-[13.5px] leading-relaxed text-white/65">
          Kies wat je wilt bereiken; wij sturen binnen 24 uur een voorstel op maat met planning en investering.
        </p>
        <span className="btn btn-primary btn-sm relative mt-7 self-start">
          Start je aanvraag
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </Link>
    </Tilt>
  );
}

/** Lichte tegel met eigen kleur: de gratis website-scan. Rekt netjes mee. */
function ScanTegel({ index, vul }: { index: number; vul: boolean }) {
  return (
    <Tilt className={cn("reveal-item", vul && "flex-1")} style={order(index)}>
      <Link
        href="/prijzen#scan"
        style={{ ["--tone" as string]: "20 184 166" }}
        className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-7 shadow-card transition-[box-shadow,border-color,transform] duration-500 ease-premium hover:-translate-y-1 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_34px_80px_-34px_rgb(var(--tone)/0.6)]"
      >
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_60%_at_50%_0%,rgb(var(--tone)/0.16),transparent_70%)]" />
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgb(var(--tone)/0.12),transparent_45%)] group-hover:opacity-100" />
        <span className="relative grid h-11 w-11 place-items-center rounded-xl border border-[rgb(var(--tone)/0.25)] bg-[rgb(var(--tone)/0.12)] text-[rgb(var(--tone))] shadow-[0_8px_20px_-10px_rgb(var(--tone)/0.7)] transition-transform duration-500 ease-premium group-hover:-rotate-6 group-hover:scale-105">
          <Wand2 className="h-5 w-5" strokeWidth={1.8} aria-hidden />
        </span>
        <p className="relative mt-6 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--tone))]">Gratis website-scan</p>
        <h3 className="relative mt-2 text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-ink">Al een website? Ontdek wat hij laat liggen.</h3>
        <ul className="relative mt-5 space-y-2.5">
          {["Snelheid en Core Web Vitals", "Vindbaarheid in Google", "Conversie en AI-kansen"].map((t) => (
            <li key={t} className="flex items-center gap-2.5 text-[13px] text-ink-muted">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[rgb(var(--tone)/0.14)] text-[rgb(var(--tone))]">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              {t}
            </li>
          ))}
        </ul>
        <span className="relative mt-auto inline-flex items-center gap-2 pt-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-[rgb(var(--tone))]">
          Vraag de scan aan
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </span>
      </Link>
    </Tilt>
  );
}

/** Lichte tegel met eigen kleur: wat klanten zeggen. Rekt netjes mee. */
function ErvaringenTegel({ index, vul }: { index: number; vul: boolean }) {
  const r = REVIEWS[2] ?? REVIEWS[0];
  return (
    <Tilt className={cn("reveal-item", vul && "flex-1")} style={order(index)}>
      <a
        href="#reviews"
        style={{ ["--tone" as string]: "245 158 11" }}
        className="group relative flex h-full min-h-[340px] flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-7 shadow-card transition-[box-shadow,border-color,transform] duration-500 ease-premium hover:-translate-y-1 hover:border-[rgb(var(--tone)/0.45)] hover:shadow-[0_34px_80px_-34px_rgb(var(--tone)/0.6)]"
      >
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_60%_at_50%_0%,rgb(var(--tone)/0.14),transparent_70%)]" />
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [background:radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,50%),rgb(var(--tone)/0.12),transparent_45%)] group-hover:opacity-100" />
        <div className="relative flex items-center justify-between gap-3">
          <TrustpilotStars className="h-5 w-[104px]" />
          <span className="text-[12px] text-ink-muted">
            <strong className="text-[15px] font-semibold text-ink">4,8</strong> / 5
          </span>
        </div>
        <p className="relative mt-6 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[rgb(var(--tone))]">Wat klanten zeggen</p>
        <blockquote className="relative mt-3 text-[1.05rem] font-medium leading-snug tracking-[-0.01em] text-ink">&ldquo;{r.body}&rdquo;</blockquote>
        <p className="relative mt-4 flex items-center gap-2.5 text-[12.5px] text-ink-muted">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[rgb(var(--tone)/0.15)] text-[11px] font-semibold text-[rgb(var(--tone))]">
            {r.author.trim().charAt(0)}
          </span>
          <span>
            <span className="block font-semibold text-ink">{r.author.replace(/[^\p{L}\p{M}\s.'-]/gu, "").trim()}</span>
            {r.handle}
          </span>
        </p>
        <span className="relative mt-auto inline-flex items-center gap-2 pt-7 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink transition-colors group-hover:text-[rgb(var(--tone))]">
          Lees alle ervaringen
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
        </span>
      </a>
    </Tilt>
  );
}
