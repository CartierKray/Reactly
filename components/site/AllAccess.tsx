"use client";

/**
 * components/site/AllAccess.tsx
 *
 * Reactly All Access: het premium label van Reactly, terug uit BeterLease.
 * Daar opende "Powered by Reactly" onder de footer een venster met het logo
 * "Reactly ALL ACCESS", als twee losse SVG's in wit en zwart
 * (public/svg/reactlyallaccess*.svg). Hier als tekst in `currentColor`, zodat
 * het thema vanzelf klopt:
 *
 *  - AllAccessLockup:  het woordmerk met ALL ACCESS eronder (of ernaast);
 *  - AllAccessPass:    een zwarte toegangspas die met de muis meekantelt, met
 *                      glans die het licht volgt en een rand die langzaam rondloopt;
 *  - AllAccessRibbon:  een smalle balk boven de bibliotheek die naar het aanbod wijst;
 *  - AllAccessSection: het aanbod zelf op de componentenpagina.
 */

import * as React from "react";
import { ArrowDown, Check } from "lucide-react";

import { WOORDMERK_FONT } from "./Brand";
import { ButtonLink } from "./Button";
import { RubikCube } from "./RubikCube";
import { CATALOG } from "@/lib/catalog";
import { cn } from "@/lib/utils";

/* ── Logo ───────────────────────────────────────────────────────────────── */

/**
 * "Reactly" in vet cursief met ALL ACCESS: gestapeld zoals het oorspronkelijke
 * logo, of naast elkaar met een dun streepje voor smalle balken. De grootte
 * volgt de lettergrootte (`text-[…]` in className); de kleur `currentColor`.
 */
export function AllAccessLockup({ variant = "stack", className }: { variant?: "stack" | "inline"; className?: string }) {
  const stapel = variant === "stack";
  return (
    <span
      role="img"
      aria-label="Reactly All Access"
      translate="no"
      className={cn("inline-flex select-none leading-none", stapel ? "flex-col items-center" : "items-center gap-[0.45em]", className)}
      style={WOORDMERK_FONT}
    >
      <span aria-hidden className="font-bold italic tracking-[-0.01em]">
        Reactly
      </span>
      {!stapel && <span aria-hidden className="h-[0.8em] w-px bg-current opacity-30" />}
      <span
        aria-hidden
        className={cn(
          "font-semibold uppercase opacity-85",
          // De spatiëring staat ook achter de laatste letter: met een negatieve
          // marge rechts staat het woord optisch weer in het midden.
          // Gestapeld 0,27× het woordmerk (zoals het oorspronkelijke logo), maar nooit kleiner dan leesbaar.
          stapel ? "mt-[0.42em] -mr-[0.34em] text-[length:max(0.27em,7.5px)] tracking-[0.34em]" : "-mr-[0.24em] text-[0.5em] tracking-[0.24em]",
        )}
      >
        All Access
      </span>
    </span>
  );
}

/* ── De pas ─────────────────────────────────────────────────────────────── */

const KANTEL = 14;
/** Ruststand: een tikje gedraaid, zodat de pas ook stilstaand diepte heeft. */
const RUST = { x: 6, y: -11, gx: 30, gy: 20 };

/**
 * Zwarte toegangspas in de verhouding van een bankpas. Met de muis kantelt hij
 * zacht mee (één requestAnimationFrame-lus, geen React-render per frame); op
 * touch en bij "beperkte beweging" staat hij stil in zijn ruststand.
 */
export function AllAccessPass({ onderdelen, className }: { onderdelen: number; className?: string }) {
  const pas = React.useRef<HTMLDivElement>(null);
  const glans = React.useRef<HTMLDivElement>(null);
  const doel = React.useRef({ ...RUST });
  const nu = React.useRef({ ...RUST });
  const frame = React.useRef<number | null>(null);

  const lus = React.useCallback(() => {
    const c = nu.current;
    const t = doel.current;
    c.x += (t.x - c.x) * 0.1;
    c.y += (t.y - c.y) * 0.1;
    c.gx += (t.gx - c.gx) * 0.1;
    c.gy += (t.gy - c.gy) * 0.1;
    if (pas.current) pas.current.style.transform = `rotateX(${c.x.toFixed(2)}deg) rotateY(${c.y.toFixed(2)}deg)`;
    if (glans.current) glans.current.style.background = `radial-gradient(circle at ${c.gx.toFixed(1)}% ${c.gy.toFixed(1)}%, rgb(255 255 255 / 0.16), transparent 55%)`;
    const rust = Math.abs(t.x - c.x) + Math.abs(t.y - c.y) + Math.abs(t.gx - c.gx) + Math.abs(t.gy - c.gy) < 0.05;
    frame.current = rust ? null : requestAnimationFrame(lus);
  }, []);

  React.useEffect(
    () => () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    },
    [],
  );

  const start = () => {
    if (frame.current === null) frame.current = requestAnimationFrame(lus);
  };
  const beweeg = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    doel.current = { x: (py - 0.5) * -KANTEL, y: (px - 0.5) * KANTEL, gx: px * 100, gy: py * 100 };
    start();
  };
  const los = () => {
    doel.current = { ...RUST };
    start();
  };

  return (
    <div className={cn("group relative mx-auto w-full max-w-[420px]", className)} onPointerMove={beweeg} onPointerLeave={los}>
      {/* Licht achter de pas, zodat hij loskomt van het donkere vlak; sterker bij hover. */}
      <div aria-hidden className="absolute -inset-x-6 -bottom-10 top-6 bg-[radial-gradient(closest-side,rgb(255_255_255/0.13),transparent)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
      <div aria-hidden className="absolute inset-x-10 -bottom-12 top-1/2 bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/0.35),transparent)]" />
      <div className="relative motion-safe:animate-float" style={{ perspective: "1200px" }}>
        <div
          ref={pas}
          className="relative aspect-[1.586] w-full rounded-[1.4rem] [transform-style:preserve-3d] will-change-transform"
          style={{ transform: `rotateX(${RUST.x}deg) rotateY(${RUST.y}deg)` }}
        >
          <div aria-hidden className="pass-rand absolute -inset-px rounded-[calc(1.4rem+1px)]" />
          <div className="noise absolute inset-0 overflow-hidden rounded-[1.4rem] bg-[linear-gradient(150deg,#2a2e3a_0%,#14161d_42%,#0b0c11_70%,#1d2029_100%)] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_44px_90px_-30px_rgba(0,0,0,0.9)]">
            <div aria-hidden className="bg-dot-pattern absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_80%_10%,#000,transparent_65%)]" />
            <div aria-hidden className="absolute -right-16 -top-24 h-64 w-64 bg-[radial-gradient(closest-side,rgb(255_255_255/0.1),transparent)]" />
            <div aria-hidden className="absolute -bottom-28 -left-12 h-64 w-64 bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
            {/* Vaste schuine glans, zoals op een echte pas. */}
            <div aria-hidden className="absolute inset-0 bg-[linear-gradient(115deg,transparent_28%,rgb(255_255_255/0.07)_44%,transparent_58%)]" />

            <div className="relative flex h-full flex-col justify-between p-4 sm:p-7">
              <div className="flex items-start justify-between gap-3">
                <span className="pt-0.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-white/55 sm:text-[9.5px]">Toegangspas</span>
                <RubikCube size={28} pose="front" shadow={false} className="-mr-3 -mt-3 sm:-mr-2 sm:-mt-2" />
              </div>
              <AllAccessLockup className="items-start self-start text-[1.8rem] sm:text-[2.7rem]" />
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[8.5px] font-semibold uppercase tracking-[0.24em] text-white/45">Inbegrepen</p>
                  <p className="mt-1 text-[11px] font-medium text-white/85 sm:text-[11.5px]">De hele bibliotheek</p>
                </div>
                <div className="text-right">
                  <p className="text-[8.5px] font-semibold uppercase tracking-[0.24em] text-white/45">Onderdelen</p>
                  <p className="mt-1 text-[11px] font-medium tabular-nums text-white/85 sm:text-[11.5px]">{onderdelen}+</p>
                </div>
              </div>
            </div>
          </div>
          <div ref={glans} aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.4rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </div>
      </div>
    </div>
  );
}

/* ── Op de componentenpagina ────────────────────────────────────────────── */

const AANVRAAG = `/contact?pakket=${encodeURIComponent("Reactly All Access")}`;

/** Smalle balk boven de bibliotheek: wie alles wil, ziet meteen dat het kan. */
export function AllAccessRibbon({ className }: { className?: string }) {
  return (
    <a
      href="#all-access"
      className={cn(
        "deep noise group relative isolate flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-white/10 bg-page px-5 py-3.5 text-white transition-shadow duration-500 hover:shadow-[0_18px_40px_-22px_rgb(var(--glow-rgb)/0.8)]",
        className,
      )}
    >
      <span aria-hidden className="pointer-events-none absolute -left-10 -top-16 -z-10 h-40 w-64 bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
      <span className="flex min-w-0 items-center gap-4">
        <AllAccessLockup variant="inline" className="shrink-0 text-[1.1rem]" />
        <span className="hidden truncate text-[12.5px] text-white/60 md:block">Alles in één keer, ook wat er nog bij komt.</span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors group-hover:text-white">
        Bekijk
        <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
      </span>
    </a>
  );
}

const VOORDELEN = ["Alle templates en componentpakketten", "Nieuwe toevoegingen komen er vanzelf bij", "Gebouwd met Next.js en Tailwind CSS", "Strak, consistent en responsief"];

/** Het aanbod: diep vlak met uitleg, cijfers uit de bibliotheek en de pas. */
export function AllAccessSection() {
  const templates = CATALOG.filter((c) => c.kind === "template").length;
  const pakketten = CATALOG.filter((c) => c.kind === "pack").length;
  const onderdelen = CATALOG.reduce((s, c) => s + c.items, 0);
  const cijfers = [
    { waarde: templates, label: "Templates" },
    { waarde: pakketten, label: "Pakketten" },
    { waarde: onderdelen, label: "Onderdelen" },
  ];

  return (
    <div className="deep noise relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-page text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 -top-32 h-[460px] w-[460px] bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
        <div className="absolute -bottom-40 right-[8%] h-[480px] w-[560px] bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-[0.14]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      </div>

      <div className="grid items-center gap-12 px-6 py-14 sm:px-10 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-14 lg:py-20">
        <div>
          <p className="eyebrow">
            <span aria-hidden className="h-px w-7 bg-gradient-to-r from-transparent to-white/40" />
            <span className="text-white/60">Reactly All Access</span>
          </p>
          <h2 id="all-access-title" className="mt-5 text-[2rem] font-semibold leading-[1.05] tracking-[-0.025em] sm:text-[2.5rem] md:text-[3rem]">
            Eén pas voor de <span className="text-gradient">hele bibliotheek</span>
          </h2>
          <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-white/65 md:text-[15px]">
            Geen losse templates of pakketten meer kiezen. Met All Access heb je alles in één keer, en ook wat er nog bij komt.
          </p>

          <dl className="mt-8 grid max-w-md grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-white/[0.04]">
            {cijfers.map(({ waarde, label }) => (
              <div key={label} className="flex flex-col-reverse px-4 py-3.5">
                <dt className="mt-1.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-white/50">{label}</dt>
                <dd className="text-[1.55rem] font-medium leading-none tracking-[-0.02em] tabular-nums">{waarde}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-8 grid gap-x-6 gap-y-2.5 text-[13px] text-white/80 sm:grid-cols-2">
            {VOORDELEN.map((t) => (
              <li key={t} className="flex items-start gap-2.5">
                <span className="mt-px grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-white/10 text-white">
                  <Check className="h-2.5 w-2.5" strokeWidth={3.2} aria-hidden />
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            {/* shrink-0: naast het tekstje mag de knop niet krimpen (dan viel het pijltje weg). */}
            <ButtonLink href={AANVRAAG} size="lg" arrow="right" className="shrink-0">
              Vraag All Access aan
            </ButtonLink>
            <p className="text-[11.5px] text-white/50">Prijs op aanvraag. Je zit nergens aan vast.</p>
          </div>
        </div>

        <AllAccessPass onderdelen={onderdelen} className="lg:justify-self-end" />
      </div>
    </div>
  );
}
