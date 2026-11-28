"use client";

/**
 * components/site/home/AxisRing.tsx
 *
 * "Achter de schermen": de foto's van het team op een draaiende ring in 3D,
 * zoals de AxisRingCarousel op BeterLease, in de stijl van Reactly. De voorste
 * kaart staat scherp en vooraan, de rest draait de diepte in (kleiner, zachter,
 * iets wazig). Vegen of slepen draait de ring en klikt hem op de dichtstbijzijnde
 * kaart vast; pijltjes, pijltoetsen en een rustige automatische draai (die
 * stopt zodra je erop wijst of hem aanraakt) doen hetzelfde.
 *
 * Zonder bibliotheek: één hoek die met een veer naar zijn doel beweegt
 * (requestAnimationFrame) en per kaart een CSS-transform. Buiten beeld draait
 * niets. Bij "beweging verminderen" geen automatische draai en springt hij
 * direct naar de volgende kaart.
 */

import * as React from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Wordmark } from "../Brand";
import { cn } from "@/lib/utils";

type Kaart = { src: string; tag: string; titel: string; tekst: string };

const KAARTEN: Kaart[] = [
  { src: "/images/back-1.jpg", tag: "Workshop", titel: "Strategie & UX-sessies", tekst: "We beginnen bij je doel: wie wil je bereiken en wat moet de site opleveren?" },
  { src: "/images/front-2.jpg", tag: "Sprint", titel: "Bouwen, testen, opleveren", tekst: "Elke week iets nieuws om te bekijken, zodat je nooit voor verrassingen staat." },
  { src: "/images/front.jpg", tag: "Development", titel: "Van code tot live", tekst: "Maatwerk in Next.js: snel, veilig en klaar om mee te groeien." },
  { src: "/images/back-3.jpg", tag: "Team", titel: "Eén vast team", tekst: "Dezelfde mensen van eerste schets tot livegang, en daarna." },
  { src: "/images/front-1.jpg", tag: "Design", titel: "Elk detail ontworpen", tekst: "Pixel voor pixel uitgewerkt, op elk scherm getest." },
  { src: "/images/back-2.jpg", tag: "Livegang", titel: "Lancering & groei", tekst: "Na de lancering meten, testen en verbeteren we door." },
];

const mod = (n: number, m: number) => ((n % m) + m) % m;
/** Hoek naar het bereik -180…180. */
const norm = (a: number) => mod(a + 180, 360) - 180;

export default function AxisRing({ className }: { className?: string }) {
  const N = KAARTEN.length;
  const stap = 360 / N;
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const [breedte, setBreedte] = React.useState(1100);
  const [hoek, setHoek] = React.useState(0);
  const doel = React.useRef(0);
  const huidig = React.useRef(0);
  const snelheid = React.useRef(0);
  const raf = React.useRef(0);
  const [inBeeld, setInBeeld] = React.useState(false);
  const [rust, setRust] = React.useState(false);
  const [vast, setVast] = React.useState(false);
  const sleep = React.useRef<{ x: number; a0: number; id: number; bewogen: boolean } | null>(null);

  // Kaartmaten volgen de breedte van het blok.
  React.useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBreedte(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    setRust(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = wrapRef.current;
    if (!el || !("IntersectionObserver" in window)) return setInBeeld(true);
    const io = new IntersectionObserver(([e]) => setInBeeld(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const kaartB = Math.round(Math.min(560, Math.max(250, breedte * (breedte < 640 ? 0.74 : 0.46))));
  const kaartH = Math.round(kaartB * 0.68);
  const straal = Math.round((N * (kaartB + (breedte < 640 ? 40 : 90))) / (2 * Math.PI));

  // Veer: de hoek beweegt soepel naar zijn doel.
  const start = React.useCallback(() => {
    if (raf.current) return;
    const tik = () => {
      const verschil = doel.current - huidig.current;
      snelheid.current = snelheid.current * 0.78 + verschil * 0.085;
      huidig.current += snelheid.current;
      if (Math.abs(verschil) < 0.02 && Math.abs(snelheid.current) < 0.02) {
        huidig.current = doel.current;
        snelheid.current = 0;
        setHoek(huidig.current);
        raf.current = 0;
        return;
      }
      setHoek(huidig.current);
      raf.current = requestAnimationFrame(tik);
    };
    raf.current = requestAnimationFrame(tik);
  }, []);
  React.useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const naar = React.useCallback(
    (richting: number) => {
      doel.current = Math.round(doel.current / stap) * stap - richting * stap;
      if (rust) {
        huidig.current = doel.current;
        setHoek(doel.current);
      } else start();
    },
    [rust, stap, start],
  );

  // Rustig vanzelf door, zolang hij in beeld is en niemand ermee bezig is.
  React.useEffect(() => {
    if (!inBeeld || rust || vast) return;
    const id = window.setInterval(() => naar(1), 4200);
    return () => window.clearInterval(id);
  }, [inBeeld, rust, vast, naar]);

  const actief = mod(Math.round(-hoek / stap), N);

  const onPointerDown = (e: React.PointerEvent) => {
    sleep.current = { x: e.clientX, a0: huidig.current, id: e.pointerId, bewogen: false };
    setVast(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = sleep.current;
    if (!s || s.id !== e.pointerId) return;
    const dx = e.clientX - s.x;
    if (!s.bewogen && Math.abs(dx) > 6) {
      s.bewogen = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (!s.bewogen) return;
    cancelAnimationFrame(raf.current);
    raf.current = 0;
    huidig.current = s.a0 + (dx / kaartB) * stap;
    doel.current = huidig.current;
    setHoek(huidig.current);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const s = sleep.current;
    sleep.current = null;
    if (!s || s.id !== e.pointerId || !s.bewogen) return;
    doel.current = Math.round(huidig.current / stap) * stap;
    start();
  };

  const k = KAARTEN[actief];

  return (
    <div
      ref={wrapRef}
      role="region"
      aria-roledescription="carrousel"
      aria-label="Achter de schermen bij Reactly"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          naar(1);
        }
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          naar(-1);
        }
      }}
      onPointerEnter={(e) => e.pointerType === "mouse" && setVast(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setVast(false)}
      onFocus={() => setVast(true)}
      onBlur={() => setVast(false)}
      className={cn("relative select-none outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-4 focus-visible:ring-offset-page", className)}
    >
      {/* De ring */}
      <div
        className="relative touch-pan-y [perspective:2200px]"
        style={{ height: kaartH + 80 }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* Lichtvloer onder de voorste kaart */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-24 w-[70%] bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/0.22),transparent)] blur-2xl" />
        <div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{ transform: `translateZ(${-straal}px) rotateX(-4deg) rotateY(${hoek}deg)` }}
        >
          {KAARTEN.map((kaart, i) => {
            const wereld = norm(i * stap + hoek);
            const diepte = Math.abs(wereld) / 180; // 0 = voor, 1 = achter
            const voor = i === actief;
            return (
              <figure
                key={kaart.src}
                aria-hidden={!voor}
                className="absolute left-1/2 top-1/2 m-0 [backface-visibility:hidden]"
                style={{
                  width: kaartB,
                  height: kaartH,
                  transform: `translate(-50%, -50%) rotateY(${i * stap}deg) translateZ(${straal}px)`,
                  zIndex: 100 - Math.round(diepte * 100),
                }}
              >
                <div
                  className="relative h-full w-full overflow-hidden rounded-[1.6rem] border border-line bg-surface-sunken shadow-[0_40px_90px_-40px_rgba(10,12,20,0.55)] transition-[filter,opacity] duration-500 dark:border-white/10 dark:shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]"
                  style={{
                    opacity: voor ? 1 : 0.35 + (1 - diepte) * 0.55,
                    filter: voor || rust ? "none" : `blur(${(diepte * 3).toFixed(1)}px) saturate(${(1 - diepte * 0.5).toFixed(2)})`,
                  }}
                >
                  <Image
                    src={kaart.src}
                    alt={voor ? `${kaart.tag}: ${kaart.titel}` : ""}
                    fill
                    draggable={false}
                    sizes="(min-width: 1024px) 560px, 76vw"
                    className="pointer-events-none object-cover"
                  />
                  <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                  <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_60%_at_50%_0%,rgba(255,255,255,0.16),transparent_60%)] mix-blend-overlay" />
                  <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/45 to-transparent" />
                  <Wordmark className="absolute left-5 top-4 text-[1.1rem] text-white/95 [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]" />
                  <figcaption className="absolute inset-x-5 bottom-5 text-white">
                    <span className="inline-block rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] backdrop-blur-md">
                      {kaart.tag}
                    </span>
                    <span className="mt-2 block text-[1.2rem] font-semibold leading-tight tracking-[-0.01em] md:text-[1.45rem]">{kaart.titel}</span>
                  </figcaption>
                </div>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Bijschrift en bediening */}
      <div className="mx-auto mt-6 flex max-w-xl flex-col items-center gap-5 text-center">
        <p aria-live="polite" className="min-h-[3em] text-[14px] leading-relaxed text-ink-muted">
          <span className="font-medium text-ink">{k.titel}.</span> {k.tekst}
        </p>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => naar(-1)}
            aria-label="Vorige foto"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition-[transform,border-color] duration-300 ease-premium hover:-translate-x-0.5 hover:border-ink/25 active:scale-95"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
          <span className="min-w-[4.5rem] text-[12px] font-medium tabular-nums text-ink-subtle">
            {String(actief + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => naar(1)}
            aria-label="Volgende foto"
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink transition-[transform,border-color] duration-300 ease-premium hover:translate-x-0.5 hover:border-ink/25 active:scale-95"
          >
            <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
