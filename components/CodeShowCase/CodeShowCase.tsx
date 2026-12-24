"use client";

/**
 * components/CodeShowCase/CodeShowCase.tsx  (FeatureShowcaseGrid)
 *
 * Het techniekraster op de homepage: negen interactieve kaarten (filters,
 * responsive, dark mode, micro-interacties, CSS-grid, Core Web Vitals, 3D,
 * animaties, verlopen). In licht thema zacht grijze kaarten met witte
 * podia, in donker de diepe vlakken van voorheen:
 *
 *  - een lichtrand en zachte lichtvlek die de muis volgen (CSS-variabelen,
 *    dus geen React-render per beweging);
 *  - per kaart het bijbehorende codelabel;
 *  - filters zelf kiezen (de carrousel pauzeert onder je muis);
 *  - de licht/donker-schuif volgt je muis, werkt met vinger en pijltjestoetsen
 *    en zwaait één keer uit zichzelf als hij in beeld komt;
 *  - rasterlijnen en klassen zichtbaar bij hover in het CSS-grid;
 *  - 3D met glans en live waarden, animaties met een gloeiend spoor, verlopen
 *    die vullen zodra ze in beeld komen;
 *  - alles staat stil buiten beeld: geen timers of animaties voor niets;
 *  - vanaf tablet een lopende band (stil onder je muis), op telefoon een rij
 *    om door te vegen in plaats van zes kaarten onder elkaar.
 */

import * as React from "react";
import Image from "next/image";
import { Bell, CalendarCheck, Check, Copy, CreditCard, Heart, Loader2, Pause, Play, Star } from "lucide-react";

import { TiltImageCard } from "../TiltShineCard/TiltImageCard";
import { Wordmark } from "../site/Brand";
import { SwipeDots } from "../site/SwipeDots";
import { cn } from "@/lib/utils";

/* ── Hulpmiddelen ──────────────────────────────────────────────────────── */

function useInView<T extends Element>(rootMargin = "120px") {
  const ref = React.useRef<T>(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);
  return [ref, inView] as const;
}

function ShowcaseCard({
  icon,
  title,
  code,
  text,
  className,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  code: string;
  text: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = React.useRef<HTMLElement>(null);
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      className={cn(
        "group/card relative isolate shrink-0 rounded-[1.5rem] p-px transition-transform duration-500 ease-premium hover:-translate-y-1",
        // Lopende band (vanaf tablet): vaste breedte; de ruimte zit in een marge,
        // zodat -50% precies één ronde is en de lus naadloos doorloopt.
        "md:mr-4 md:w-[370px] lg:w-[410px] xl:w-[430px]",
        // Lichtrand die de muis volgt: in licht een grijze rand (net donker genoeg
        // om de kaart van de witte pagina los te zetten), in donker wit.
        "bg-[radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,0%),rgb(15_20_40/0.3),rgb(15_20_40/0.14)_42%,rgb(15_20_40/0.13))]",
        "dark:bg-[radial-gradient(520px_circle_at_var(--mx,50%)_var(--my,0%),rgb(255_255_255/0.28),rgb(255_255_255/0.07)_42%,rgb(255_255_255/0.06))]",
        "shadow-[0_24px_60px_-42px_rgba(15,20,40,0.5)] dark:shadow-[0_30px_70px_-34px_rgba(0,0,0,0.75)]",
        className,
      )}
    >
      <div className="relative h-full overflow-hidden rounded-[calc(1.5rem-1px)] bg-[#f3f4f6] p-3.5 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:bg-page dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]">
        {/* Zachte lichtval bovenin: geeft elke kaart diepte. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-[radial-gradient(80%_100%_at_50%_0%,rgba(255,255,255,0.9),transparent_70%)] dark:bg-[radial-gradient(80%_100%_at_50%_0%,rgba(255,255,255,0.05),transparent_70%)]" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(460px_circle_at_var(--mx,50%)_var(--my,0%),rgba(255,255,255,0.8),transparent_62%)] opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 dark:bg-[radial-gradient(460px_circle_at_var(--mx,50%)_var(--my,0%),rgba(255,255,255,0.07),transparent_62%)]"
        />
        <header className="relative z-10 mb-5 flex items-start gap-3.5 px-1 pt-4 max-md:flex-col max-md:gap-3 md:pt-5">
          <div className="shrink-0 pt-0.5 opacity-90 transition-transform duration-500 ease-premium group-hover/card:-translate-y-0.5 group-hover/card:scale-[1.04] [&_svg]:h-[42px] max-md:[&_svg]:h-[36px]">{icon}</div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-[1.02rem] font-medium tracking-[-0.01em]">{title}</h3>
              <code className="rounded-md border border-line bg-white px-1.5 py-0.5 font-mono text-[10px] text-ink-muted dark:border-white/10 dark:bg-white/[0.06] dark:text-white/70">{code}</code>
            </div>
            <p className="mt-1 max-w-xs text-[12px] leading-relaxed text-ink-muted dark:text-white/60">{text}</p>
          </div>
        </header>
        <div className="relative">{children}</div>
      </div>
    </article>
  );
}

/** Het "podium" van een demo: donker, met stippen en een zachte vignet. */
function Stage({ className, children, style }: { className?: string; children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border border-line bg-white bg-dot-pattern dark:border-white/10 dark:bg-[#06070a]/70", className)} style={style}>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_62%,rgba(15,20,40,0.06))] dark:bg-[radial-gradient(120%_90%_at_50%_0%,transparent_55%,rgba(0,0,0,0.55))]" />
      {children}
    </div>
  );
}

/* ── 1. Filters ────────────────────────────────────────────────────────── */

const FILTERS = [
  { name: "blur-sm", className: "backdrop-blur-sm" },
  { name: "brightness-150", className: "backdrop-brightness-150" },
  { name: "grayscale", className: "backdrop-grayscale" },
  { name: "contrast-150", className: "backdrop-contrast-150" },
  { name: "saturate-200", className: "backdrop-saturate-200" },
  { name: "sepia", className: "backdrop-sepia" },
];
/** Foto en filtervenster even groot, in vaste pixels (los van de lettergrootte). */
const FOTO = 196;

function FiltersDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [active, setActive] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [x, setX] = React.useState<number | null>(null);
  const [animeer, setAnimeer] = React.useState(false);

  React.useEffect(() => {
    if (!inView || paused) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % FILTERS.length), 2200);
    return () => window.clearInterval(id);
  }, [inView, paused]);

  // Het actieve venster precies op de foto: gemeten in plaats van een vaste
  // stapgrootte. Die ging uit van 16px-rem, terwijl de site op 92% staat, en
  // liep daardoor per filter een stukje verder uit.
  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;
    const meet = () => {
      const pane = track.children[active] as HTMLElement | undefined;
      if (pane) setX(stage.clientWidth / 2 - (pane.offsetLeft + pane.offsetWidth / 2));
    };
    meet();
    const ro = new ResizeObserver(meet);
    ro.observe(stage);
    return () => ro.disconnect();
  }, [active]);

  // Pas na de eerste meting animeren: geen zwiep bij het verschijnen.
  React.useEffect(() => {
    if (x === null || animeer) return;
    const id = requestAnimationFrame(() => setAnimeer(true));
    return () => cancelAnimationFrame(id);
  }, [x, animeer]);

  return (
    <div ref={ref} onPointerEnter={() => setPaused(true)} onPointerLeave={() => setPaused(false)}>
      <Stage className="h-[320px]">
        <div ref={stageRef} className="absolute inset-0">
          <div className="absolute inset-0 grid place-items-center">
            <Image
              src="/images/chinese.png"
              alt="Portret onder een filter"
              width={FOTO}
              height={FOTO}
              sizes={`${FOTO}px`}
              className="rounded-xl shadow-[0_30px_60px_-28px_rgba(15,20,40,0.5)] dark:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.9)]"
              style={{ width: FOTO, height: FOTO }}
            />
          </div>
          <div
            ref={trackRef}
            className={cn("absolute left-0 top-1/2 z-10 flex items-center", animeer && "transition-transform duration-[900ms] ease-premium", x === null && "opacity-0")}
            style={{ transform: `translate3d(${x ?? 0}px, -50%, 0)` }}
          >
            {FILTERS.map((f, i) => (
              <div key={f.name} className="relative mx-5 shrink-0" style={{ width: FOTO, height: FOTO }}>
                <span
                  className={cn(
                    "absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 font-mono text-[10.5px] transition-colors duration-500",
                    i === active ? "bg-ink text-page dark:bg-white dark:text-[#0a0b10]" : "text-ink-subtle dark:text-white/45",
                  )}
                >
                  {f.name}
                </span>
                <div
                  className={cn(
                    "h-full w-full rounded-xl border bg-white/30 shadow-inner transition-[border-color,box-shadow] duration-500 dark:bg-white/[0.08]",
                    i === active
                      ? "border-ink/30 shadow-[0_0_0_1px_rgba(15,20,40,0.06),0_20px_60px_-24px_rgba(15,20,40,0.35)] dark:border-white/35 dark:shadow-[0_0_0_1px_rgba(255,255,255,0.15),0_20px_60px_-20px_rgba(255,255,255,0.25)]"
                      : "border-ink/10 dark:border-white/10",
                  )}
                >
                  <div className={`h-full w-full rounded-xl ${f.className} bg-white/20 dark:bg-white/[0.06]`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Stage>
      <div role="tablist" aria-label="Kies een filter" className="mt-3 flex flex-wrap gap-1.5">
        {FILTERS.map((f, i) => (
          <button
            key={f.name}
            type="button"
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={cn(
              "rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition-all duration-300",
              i === active
                ? "border-ink bg-ink text-page dark:border-white/50 dark:bg-white dark:text-[#0a0b10]"
                : "border-line bg-white text-ink-muted hover:border-ink/25 hover:text-ink dark:border-white/10 dark:bg-white/[0.04] dark:text-white/60 dark:hover:border-white/25 dark:hover:text-white",
            )}
          >
            {f.name}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── 2. Dark mode ──────────────────────────────────────────────────────── */

function DarkModeDemo() {
  const [wrapRef, inView] = useInView<HTMLDivElement>("0px");
  const box = React.useRef<HTMLDivElement>(null);
  const [pct, setPct] = React.useState(50);
  const dragging = React.useRef(false);
  const touched = React.useRef(false);
  const swept = React.useRef(false);

  const fromX = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    touched.current = true;
    setPct(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };

  // Eén keer uit zichzelf heen en weer zwaaien als de kaart in beeld komt.
  React.useEffect(() => {
    if (!inView || swept.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    swept.current = true;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      if (touched.current) return;
      const p = Math.min(1, (t - t0) / 2200);
      setPct(50 + Math.sin(p * Math.PI * 2) * 26 * (1 - p * 0.4));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setPct(50);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <div ref={wrapRef}>
      <Stage className="flex h-[320px] items-center justify-center p-3">
        <div
          ref={box}
          role="slider"
          tabIndex={0}
          aria-label="Vergelijk licht en donker"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pct)}
          aria-valuetext={`${Math.round(pct)}% licht`}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
              e.preventDefault();
              touched.current = true;
              setPct((p) => Math.max(0, Math.min(100, p + (e.key === "ArrowRight" ? 5 : -5))));
            }
          }}
          onPointerDown={(e) => {
            dragging.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            fromX(e.clientX);
          }}
          onPointerMove={(e) => (dragging.current || e.pointerType === "mouse") && fromX(e.clientX)}
          onPointerUp={() => (dragging.current = false)}
          onPointerCancel={() => (dragging.current = false)}
          className="relative mx-auto aspect-[375/448] w-full max-w-[232px] cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-xl border border-white/10 bg-gray-900 outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          <Image src="/images/darkmodeimg.png" alt="Dezelfde app in donker thema" fill sizes="340px" className="pointer-events-none object-cover" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}>
            <Image src="/images/lightmodeimg.png" alt="De app in licht thema" fill sizes="340px" className="pointer-events-none object-cover" />
          </div>
          <span className={cn("absolute left-3 top-3 z-10 rounded-full bg-white/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0a0b10] backdrop-blur transition-opacity", pct < 18 && "opacity-0")}>Licht</span>
          <span className={cn("absolute right-3 top-3 z-10 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur transition-opacity", pct > 82 && "opacity-0")}>Donker</span>
          <div aria-hidden className="absolute inset-y-0 z-10 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white to-transparent shadow-[0_0_18px_rgba(255,255,255,0.7)]" style={{ left: `${pct}%` }} />
          <div aria-hidden className="absolute top-1/2 z-10 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/50 bg-white/20 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.6)] backdrop-blur-md" style={{ left: `${pct}%` }}>
            <svg width="16" height="9" viewBox="0 0 15 8" fill="none">
              <path d="M1 4L4 1M1 4L4 7M1 4H14M14 4L11 1M14 4L11 7" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </Stage>
    </div>
  );
}

/* ── 3. CSS-grid ───────────────────────────────────────────────────────── */

const TILES = [
  { src: "/images/grid-1.png", label: "Treehouses", cls: "row-span-2", code: "row-span-2", w: 600, h: 800 },
  { src: "/images/grid-2.png", label: "Mansions", cls: "", code: "col-span-1", w: 600, h: 400 },
  { src: "/images/grid-3.png", label: "Lakefront cottages", cls: "", code: "col-span-1", w: 600, h: 400 },
  { src: "/images/grid-4.png", label: "Designer homes", cls: "col-span-2", code: "col-span-2", w: 1200, h: 400 },
];

function GridDemo() {
  return (
    <Stage className="h-[320px] p-2">
      <div className="group/grid relative grid h-full grid-cols-2 gap-2 overflow-hidden rounded-xl sm:grid-cols-3">
        {TILES.map((t) => (
          <div
            key={t.label}
            className={cn(
              "group/tile relative overflow-hidden rounded-xl transition-[filter] duration-500 group-hover/grid:blur-[2px] group-hover/grid:brightness-[.55] hover:!blur-none hover:!brightness-100",
              t.cls,
            )}
          >
            <Image src={t.src} alt={t.label} width={t.w} height={t.h} sizes="(min-width: 768px) 400px, 50vw" className="h-full w-full object-cover transition-transform duration-700 ease-premium group-hover/tile:scale-[1.06]" />
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-xl border border-dashed border-white/0 transition-colors duration-500 group-hover/grid:border-white/35" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3.5 pt-10">
              <span className="text-[12.5px] font-medium text-white">{t.label}</span>
              <code className="translate-y-1 rounded bg-white/90 px-1.5 py-0.5 font-mono text-[9.5px] text-[#0a0b10] opacity-0 transition-all duration-300 group-hover/tile:translate-y-0 group-hover/tile:opacity-100">{t.code}</code>
            </div>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/* ── 5. Transities & animaties ─────────────────────────────────────────── */

const EASINGS = [
  { label: "linear", path: "M0 32 L32 0", from: "#9ca3af", to: "#4b5563", inkt: true },
  { label: "ease-out", path: "M0 32 C8 0, 24 0, 32 0", from: "#7dd3fc", to: "#38bdf8", inkt: false },
  { label: "ease-in-out", path: "M0 32 C8 0, 24 32, 32 0", from: "#c4b5fd", to: "#a78bfa", inkt: false },
  { label: "ease-in", path: "M0 32 C8 32, 24 0, 32 0", from: "#f9a8d4", to: "#f472b6", inkt: false },
];

function EasingDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const play = inView ? "running" : "paused";
  return (
    <div ref={ref}>
      <Stage className="flex h-[320px] flex-col justify-between p-6">
        {EASINGS.map(({ label, path, from, to, inkt }) => (
          <div key={label} className="relative z-30 flex items-center gap-4">
            <div className="flex w-40 shrink-0 items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-line bg-surface-sunken text-ink dark:border-white/10 dark:bg-white/[0.04] dark:text-white">
                <svg viewBox="-2 -2 36 36" width="26" height="26" fill="none" aria-hidden>
                  <path d={path} stroke={inkt ? "currentColor" : to} strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </div>
              <span className="font-mono text-[11px] text-ink-muted dark:text-white/80">{label}</span>
            </div>
            <div className="relative h-8 w-full">
              <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-ink/10 dark:border-white/10" />
              <div className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-ink/20 dark:bg-white/25" />
              <div className="absolute right-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-ink/20 dark:bg-white/25" />
              {/* Spoor */}
              <div
                className="absolute top-1/2 h-7 w-7 -translate-y-1/2 rounded-md opacity-30 blur-[6px]"
                style={{ background: `linear-gradient(135deg, ${from}, ${to})`, animation: `rd-move 2.6s ${label} -0.12s infinite alternate`, animationPlayState: play }}
              />
              <div
                className={cn("absolute top-1/2 h-7 w-7 -translate-y-1/2 rounded-md", inkt && "!bg-[#0a0b10] dark:!bg-white")}
                style={{
                  background: `linear-gradient(135deg, ${from}, ${to})`,
                  boxShadow: inkt ? "0 10px 24px -10px rgba(15,20,40,0.5), inset 0 1px 0 rgba(255,255,255,0.4)" : `0 0 24px -2px ${to}, inset 0 1px 0 rgba(255,255,255,0.6)`,
                  animation: `rd-move 2.6s ${label} infinite alternate`,
                  animationPlayState: play,
                }}
              />
            </div>
          </div>
        ))}
      </Stage>
      {/* Alleen horizontaal: het centreren op de lijn doet -translate-y-1/2 al
          (de `translate`-eigenschap telt op bij `transform`, dus -50% hier
          erbij zette de blokjes een half blokje te hoog). */}
      <style>{`@keyframes rd-move { from { left: 0%; transform: translateX(0); } to { left: 100%; transform: translateX(-100%); } }`}</style>
    </div>
  );
}

/* ── 6. Verlopen ───────────────────────────────────────────────────────── */

const BARS = [
  { label: "Render time performance", value: 6.4, cls: "from-emerald-400 via-cyan-400 to-sky-400" },
  { label: "Real-time frame rate", value: 4.2, cls: "from-pink-500 via-orange-300 to-yellow-300" },
  { label: "Multi-platform build time", value: 2.7, cls: "from-purple-500 via-indigo-400 to-cyan-400" },
  { label: "Shader compile duration", value: 3.8, cls: "from-fuchsia-500 via-rose-400 to-orange-300" },
  { label: "Animation smoothness", value: 5.1, cls: "from-lime-400 via-green-400 to-emerald-500" },
  { label: "Startup time", value: 1.9, cls: "from-sky-300 via-blue-500 to-indigo-500" },
];

function GradientDemo() {
  const [ref, inView] = useInView<HTMLDivElement>("-60px");
  const [gevuld, setGevuld] = React.useState(false);
  React.useEffect(() => {
    if (inView) setGevuld(true);
  }, [inView]);
  return (
    <div ref={ref}>
      <Stage className="h-[320px] px-6 py-5">
        <div className="relative z-30 space-y-[13px] text-[12px] font-medium">
          {BARS.map((b, i) => (
            <div key={b.label}>
              <div className="flex items-center justify-between">
                <span className="text-ink dark:text-white/85">{b.label}</span>
                <span className="font-mono text-[11px] text-ink-muted tabular-nums dark:text-white/60">{b.value.toFixed(1)}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-ink/[0.06] dark:bg-white/[0.06]">
                <div
                  className={cn("relative h-full overflow-hidden rounded-full bg-gradient-to-r transition-[width] duration-[1400ms] ease-premium", b.cls)}
                  style={{ width: gevuld ? `${Math.min(100, b.value * 13.5)}%` : "0%", transitionDelay: `${i * 110}ms` }}
                >
                  <span aria-hidden className="absolute inset-y-0 -left-1/3 w-1/3 animate-[rd-shine_2.8s_ease-in-out_infinite] bg-gradient-to-r from-transparent via-white/45 to-transparent" style={{ animationPlayState: inView ? "running" : "paused", animationDelay: `${i * 0.35}s` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Stage>
      <style>{`@keyframes rd-shine { 0% { transform: translateX(0); } 60%, 100% { transform: translateX(420%); } }`}</style>
    </div>
  );
}

/* ── 7. Responsive (container queries) ──────────────────────────────────── */

/** Lijntekening in de stijl van de andere kaarten. */
function LijnIcoon({ children }: { children: React.ReactNode }) {
  return (
    <svg className="h-[54px] w-auto text-ink dark:text-white" aria-hidden="true" width="112" height="72" viewBox="0 0 112 72" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

function ResponsiveDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <Stage className="flex h-[320px] items-center justify-center p-5">
        <div className="relative z-30 flex h-full w-full items-center justify-center">
          <div
            className="@container overflow-hidden rounded-xl border border-line bg-surface shadow-[0_24px_50px_-30px_rgba(15,20,40,0.45)] dark:border-white/10 dark:bg-[#0d0e13] dark:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.9)]"
            style={{ animation: "rd-resize 6s cubic-bezier(0.65,0,0.35,1) infinite alternate", animationPlayState: inView ? "running" : "paused" }}
          >
            <div className="flex items-center gap-1 border-b border-line px-3 py-2 dark:border-white/10">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-1.5 w-1.5 rounded-full bg-ink/15 dark:bg-white/20" />
              ))}
              <span className="ml-auto font-mono text-[9px] text-ink-subtle dark:text-white/40">
                <span className="@min-[360px]:hidden">telefoon</span>
                <span className="hidden @min-[360px]:inline">desktop</span>
              </span>
            </div>
            <div className="p-3">
              <span className="block h-2 w-2/3 rounded-full bg-ink/70 dark:bg-white/80" />
              <span className="mt-1.5 block h-2 w-1/3 rounded-full bg-ink/15 dark:bg-white/20" />
              <div className="mt-3 grid grid-cols-2 gap-2 @min-[360px]:grid-cols-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded-lg bg-ink/[0.05] p-1.5 dark:bg-white/[0.05]">
                    <div className="aspect-[4/3] rounded-md bg-gradient-to-br from-ink/15 to-ink/[0.04] dark:from-white/20 dark:to-white/[0.04]" />
                    <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-ink/15 dark:bg-white/20" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Stage>
      <style>{`@keyframes rd-resize { 0%, 18% { width: 100%; } 82%, 100% { width: 48%; } }`}</style>
    </div>
  );
}

/* ── 8. Micro-interacties ──────────────────────────────────────────────── */

function MicroDemo() {
  const [aan, setAan] = React.useState(true);
  const [bewaard, setBewaard] = React.useState(false);
  const [gekopieerd, setGekopieerd] = React.useState(false);
  const regel =
    "flex w-full items-center justify-between rounded-2xl border border-line bg-surface px-4 py-3 text-left transition-[transform,border-color] duration-300 ease-premium hover:border-ink/20 active:scale-[0.98] dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/20";
  return (
    <Stage className="flex h-[320px] items-center justify-center p-6">
      <div className="relative z-30 w-full max-w-[290px] space-y-2.5">
        <div className={regel}>
          <span className="text-[13px] font-medium">Meldingen</span>
          <button
            type="button"
            role="switch"
            aria-checked={aan}
            aria-label="Meldingen aan of uit"
            onClick={() => setAan((v) => !v)}
            className={cn("relative h-6 w-11 rounded-full transition-colors duration-300", aan ? "bg-ink dark:bg-white" : "bg-ink/15 dark:bg-white/15")}
          >
            <span className={cn("absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ease-premium dark:bg-[#0a0b10]", aan && "translate-x-5")} />
          </button>
        </div>
        <button type="button" aria-pressed={bewaard} onClick={() => setBewaard((v) => !v)} className={regel}>
          <span className="text-[13px] font-medium">{bewaard ? "Bewaard" : "Bewaren"}</span>
          <Heart className={cn("h-5 w-5 transition-all duration-300 ease-premium", bewaard ? "scale-110 fill-current text-ink dark:text-white" : "text-ink-muted dark:text-white/50")} aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => {
            navigator.clipboard?.writeText(`${window.location.origin}/componenten`).catch(() => {});
            setGekopieerd(true);
            window.setTimeout(() => setGekopieerd(false), 1600);
          }}
          className={regel}
        >
          <span className="font-mono text-[12px] text-ink-muted dark:text-white/60">reactly.nl/componenten</span>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold">
            {gekopieerd ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
            {gekopieerd ? "Gekopieerd" : "Kopieer"}
          </span>
        </button>
        <p className="pt-1 text-center text-[11px] text-ink-subtle dark:text-white/40">Probeer ze maar: elke klik voelt af.</p>
      </div>
    </Stage>
  );
}

/* ── 9. Core Web Vitals ─────────────────────────────────────────────────── */

const VITALS = [
  { label: "LCP", doel: "≤ 1,2 s", uitleg: "laadtijd", pct: 92 },
  { label: "INP", doel: "≤ 100 ms", uitleg: "reactie", pct: 96 },
  { label: "CLS", doel: "≤ 0,05", uitleg: "rust", pct: 100 },
];

function VitalsDemo() {
  const [ref, inView] = useInView<HTMLDivElement>("-60px");
  const [vol, setVol] = React.useState(false);
  React.useEffect(() => {
    if (inView) setVol(true);
  }, [inView]);
  const omtrek = 2 * Math.PI * 27;
  return (
    <div ref={ref}>
      <Stage className="flex h-[320px] flex-col items-center justify-center gap-7 p-6">
        <div className="relative z-30 grid w-full max-w-[360px] grid-cols-3 gap-2">
          {VITALS.map((v, i) => (
            <div key={v.label} className="flex flex-col items-center text-center">
              <div className="relative h-[76px] w-[76px]">
                <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90" aria-hidden>
                  <circle cx="32" cy="32" r="27" fill="none" strokeWidth="5" className="stroke-ink/[0.07] dark:stroke-white/10" />
                  <circle
                    cx="32"
                    cy="32"
                    r="27"
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                    className="stroke-success transition-[stroke-dashoffset] duration-[1400ms] ease-premium"
                    strokeDasharray={omtrek}
                    strokeDashoffset={vol ? omtrek * (1 - v.pct / 100) : omtrek}
                    style={{ transitionDelay: `${i * 140}ms` }}
                  />
                </svg>
                <span className="absolute inset-0 grid place-items-center text-[12px] font-semibold">{v.label}</span>
              </div>
              <span className="mt-2.5 text-[12.5px] font-semibold tabular-nums">{v.doel}</span>
              <span className="text-[10.5px] text-ink-subtle dark:text-white/50">{v.uitleg}</span>
            </div>
          ))}
        </div>
        <span className="relative z-30 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-semibold dark:border-white/10 dark:bg-white/[0.05]">
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Gemeten bij elke oplevering
        </span>
      </Stage>
    </div>
  );
}

/* ── 10. Navigatie ─────────────────────────────────────────────────────── */

const NAV = ["Product", "Prijzen", "Cases", "Contact"];

function NavDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [actief, setActief] = React.useState(0);
  const [hover, setHover] = React.useState<number | null>(null);
  const links = React.useRef<(HTMLButtonElement | null)[]>([]);
  const [pil, setPil] = React.useState({ x: 0, w: 0 });
  const toon = hover ?? actief;

  React.useEffect(() => {
    if (!inView || hover !== null) return;
    const id = window.setInterval(() => setActief((i) => (i + 1) % NAV.length), 1700);
    return () => window.clearInterval(id);
  }, [inView, hover]);

  React.useLayoutEffect(() => {
    const el = links.current[toon];
    if (el) setPil({ x: el.offsetLeft, w: el.offsetWidth });
  }, [toon]);

  return (
    <div ref={ref}>
      <Stage className="flex h-[320px] items-center justify-center p-5">
        <div className="relative z-30 w-full max-w-[400px] overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_24px_50px_-30px_rgba(15,20,40,0.45)] dark:border-white/10 dark:bg-[#0d0e13]">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 dark:border-white/10">
            <Wordmark className="text-[1rem]" />
            <div className="relative flex items-center" onMouseLeave={() => setHover(null)}>
              <span
                aria-hidden
                className="absolute top-0 h-full rounded-full bg-ink/[0.07] transition-[transform,width] duration-500 ease-premium dark:bg-white/10"
                style={{ width: pil.w, transform: `translateX(${pil.x}px)` }}
              />
              {NAV.map((n, i) => (
                <button
                  key={n}
                  ref={(el) => {
                    links.current[i] = el;
                  }}
                  type="button"
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onClick={() => setActief(i)}
                  className={cn("relative rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-300", toon === i ? "text-ink dark:text-white" : "text-ink-muted dark:text-white/50")}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="px-5 py-6">
            <span className="block h-2.5 w-3/4 rounded-full bg-ink/75 dark:bg-white/80" />
            <span className="mt-2 block h-2.5 w-1/2 rounded-full bg-ink/15 dark:bg-white/20" />
            <span className="mt-4 inline-block h-6 w-24 rounded-full bg-brand" />
          </div>
        </div>
      </Stage>
    </div>
  );
}

/* ── 11. Prijzen-schakelaar ────────────────────────────────────────────── */

const PLANS = [
  { naam: "Start", maand: 29, jaar: 24 },
  { naam: "Pro", maand: 79, jaar: 65, top: true },
];

function PrijsDemo() {
  const [jaarlijks, setJaarlijks] = React.useState(true);
  return (
    <Stage className="flex h-[320px] flex-col items-center justify-center gap-5 p-6">
      <div className="relative z-30 inline-flex rounded-full border border-line bg-surface p-1 text-[11.5px] font-medium dark:border-white/10 dark:bg-white/[0.05]">
        {[
          { v: false, l: "Maandelijks" },
          { v: true, l: "Jaarlijks" },
        ].map((o) => (
          <button
            key={o.l}
            type="button"
            aria-pressed={jaarlijks === o.v}
            onClick={() => setJaarlijks(o.v)}
            className={cn("rounded-full px-3.5 py-1.5 transition-colors duration-300", jaarlijks === o.v ? "bg-ink text-page dark:bg-white dark:text-[#0a0b10]" : "text-ink-muted dark:text-white/60")}
          >
            {o.l}
          </button>
        ))}
      </div>
      <div className="relative z-30 grid w-full max-w-[360px] grid-cols-2 gap-3">
        {PLANS.map((p) => (
          <div
            key={p.naam}
            className={cn(
              "rounded-2xl border p-4 transition-shadow duration-500",
              p.top ? "border-ink/20 bg-surface shadow-[0_20px_40px_-26px_rgba(15,20,40,0.5)] dark:border-white/20 dark:bg-white/[0.07]" : "border-line bg-surface dark:border-white/10 dark:bg-white/[0.03]",
            )}
          >
            <p className="flex items-center justify-between text-[12px] font-semibold">
              {p.naam}
              {p.top && <Star className="h-3.5 w-3.5 fill-current text-ink dark:text-white" aria-hidden />}
            </p>
            <p className="mt-3 flex items-baseline gap-1">
              <span key={`${p.naam}-${jaarlijks}`} className="enter text-[1.6rem] font-semibold leading-none tracking-[-0.03em] tabular-nums" style={{ ["--in-y" as string]: "8px", ["--dur" as string]: "0.45s" }}>
                €{jaarlijks ? p.jaar : p.maand}
              </span>
              <span className="text-[11px] text-ink-subtle dark:text-white/45">/maand</span>
            </p>
            <span className="mt-3 block h-1.5 w-3/4 rounded-full bg-ink/10 dark:bg-white/15" />
            <span className="mt-1.5 block h-1.5 w-1/2 rounded-full bg-ink/10 dark:bg-white/15" />
          </div>
        ))}
      </div>
      <span className={cn("relative z-30 rounded-full bg-success-soft px-3 py-1 text-[11px] font-semibold text-success transition-opacity duration-300", jaarlijks ? "opacity-100" : "opacity-0")}>
        2 maanden gratis bij jaarlijks
      </span>
    </Stage>
  );
}

/* ── 12. Logo's ─────────────────────────────────────────────────────────── */

const MERKEN = [
  { n: "Nova", c: "font-bold italic" },
  { n: "LUMEN", c: "font-semibold tracking-[0.2em]" },
  { n: "orbit", c: "font-medium lowercase" },
  { n: "Vertex", c: "font-semibold" },
  { n: "PULSE", c: "font-black tracking-tight" },
  { n: "Nimbus", c: "font-light italic" },
  { n: "aero", c: "font-bold lowercase tracking-wide" },
  { n: "Kite", c: "font-semibold italic" },
];

function LogoDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const rij = (omgekeerd: boolean) => (
    <div className="mask-fade-x overflow-hidden">
      <div
        className="flex w-max animate-marquee-x gap-10 py-3 group-hover/logos:[animation-play-state:paused]"
        style={{ ["--marquee-duration" as string]: omgekeerd ? "26s" : "22s", animationDirection: omgekeerd ? "reverse" : undefined, animationPlayState: inView ? undefined : "paused" }}
      >
        {[...MERKEN, ...MERKEN].map((m, i) => (
          <span key={i} aria-hidden={i >= MERKEN.length || undefined} className={cn("text-[1.25rem] text-ink/45 transition-colors duration-300 hover:text-ink dark:text-white/40 dark:hover:text-white", m.c)}>
            {m.n}
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div ref={ref}>
      <Stage className="group/logos flex h-[320px] flex-col justify-center gap-4 p-4">
        <p className="relative z-30 text-center text-[10.5px] font-semibold uppercase tracking-[0.22em] text-ink-subtle dark:text-white/40">Vertrouwd door groeiende merken</p>
        <div className="relative z-10">{rij(false)}</div>
        <div className="relative z-10">{rij(true)}</div>
      </Stage>
    </div>
  );
}

/* ── 13. Formulieren ───────────────────────────────────────────────────── */

function FormDemo() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<"leeg" | "bezig" | "klaar">("leeg");
  const geldig = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  const fout = email.length > 3 && !geldig;
  return (
    <Stage className="flex h-[320px] items-center justify-center p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!geldig || status !== "leeg") return;
          setStatus("bezig");
          window.setTimeout(() => setStatus("klaar"), 1200);
          window.setTimeout(() => {
            setStatus("leeg");
            setEmail("");
          }, 3600);
        }}
        className="relative z-30 w-full max-w-[300px] rounded-2xl border border-line bg-surface p-5 shadow-[0_24px_50px_-32px_rgba(15,20,40,0.5)] dark:border-white/10 dark:bg-white/[0.04]"
      >
        <p className="text-[13px] font-semibold">Blijf op de hoogte</p>
        <label className="relative mt-4 block">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder=" "
            className={cn(
              "peer h-12 w-full rounded-xl border bg-transparent px-3.5 pt-4 text-[13px] outline-none transition-[border-color,box-shadow] duration-300 focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.12)]",
              fout ? "border-destructive" : geldig ? "border-success" : "border-line focus:border-ink/50 dark:border-white/15 dark:focus:border-white/40",
            )}
          />
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] text-ink-subtle transition-all duration-300 peer-focus:top-3.5 peer-focus:text-[10px] peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-[10px] dark:text-white/45">
            E-mailadres
          </span>
          {geldig && <Check className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-success" aria-hidden />}
        </label>
        <p className={cn("mt-1.5 h-4 text-[11px] text-destructive transition-opacity", fout ? "opacity-100" : "opacity-0")}>Dat lijkt nog geen e-mailadres.</p>
        <button
          type="submit"
          disabled={!geldig && status === "leeg"}
          className={cn(
            "mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl text-[12.5px] font-semibold transition-all duration-300 disabled:opacity-40",
            status === "klaar" ? "bg-success text-white" : "bg-ink text-page dark:bg-white dark:text-[#0a0b10]",
          )}
        >
          {status === "bezig" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : status === "klaar" ? <Check className="h-4 w-4" aria-hidden /> : null}
          {status === "klaar" ? "Aangemeld" : "Aanmelden"}
        </button>
      </form>
    </Stage>
  );
}

/* ── 14. Achtergronden ─────────────────────────────────────────────────── */

const STIJLEN = ["Aurora", "Raster", "Mesh"] as const;

function AchtergrondDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [stijl, setStijl] = React.useState(0);
  const [vast, setVast] = React.useState(false);
  const vlak = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    if (!inView || vast) return;
    const id = window.setInterval(() => setStijl((i) => (i + 1) % STIJLEN.length), 3200);
    return () => window.clearInterval(id);
  }, [inView, vast]);
  return (
    <div ref={ref} onPointerEnter={() => setVast(true)} onPointerLeave={() => setVast(false)}>
      <Stage className="h-[320px]">
        <div
          ref={vlak}
          className="absolute inset-0 overflow-hidden bg-[#0b0c12]"
          onPointerMove={(e) => {
            const r = vlak.current?.getBoundingClientRect();
            if (r) vlak.current!.style.setProperty("--sx", `${e.clientX - r.left}px`), vlak.current!.style.setProperty("--sy", `${e.clientY - r.top}px`);
          }}
        >
          {/* Aurora */}
          <div className={cn("absolute inset-0 transition-opacity duration-1000", stijl === 0 ? "opacity-100" : "opacity-0")}>
            <div className="absolute -left-1/4 top-0 h-[120%] w-[70%] animate-[rd-drijf_9s_ease-in-out_infinite_alternate] rounded-full bg-[radial-gradient(closest-side,rgba(99,102,241,0.55),transparent)] blur-2xl" />
            <div className="absolute -right-1/4 bottom-0 h-[110%] w-[70%] animate-[rd-drijf_11s_ease-in-out_infinite_alternate-reverse] rounded-full bg-[radial-gradient(closest-side,rgba(236,72,153,0.4),transparent)] blur-2xl" />
            <div className="absolute left-1/4 top-1/3 h-[60%] w-[50%] animate-[rd-drijf_13s_ease-in-out_infinite_alternate] rounded-full bg-[radial-gradient(closest-side,rgba(6,182,212,0.35),transparent)] blur-2xl" />
          </div>
          {/* Raster met spotlight */}
          <div className={cn("absolute inset-0 transition-opacity duration-1000", stijl === 1 ? "opacity-100" : "opacity-0")}>
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(70%_70%_at_50%_50%,#000,transparent)]" />
            <div className="absolute inset-0 bg-[radial-gradient(240px_circle_at_var(--sx,50%)_var(--sy,40%),rgba(255,255,255,0.14),transparent_60%)]" />
          </div>
          {/* Mesh */}
          <div className={cn("absolute inset-0 transition-opacity duration-1000", stijl === 2 ? "opacity-100" : "opacity-0")}>
            <div className="absolute inset-0 bg-[radial-gradient(at_20%_20%,rgba(194,178,147,0.55),transparent_45%),radial-gradient(at_80%_30%,rgba(59,130,246,0.45),transparent_45%),radial-gradient(at_50%_90%,rgba(217,70,239,0.35),transparent_50%)]" />
          </div>
          <div className="absolute inset-0 grid place-items-center">
            <p className="text-center text-[1.6rem] font-semibold leading-tight tracking-[-0.03em] text-white">
              Een achtergrond
              <br />
              <span className="text-white/60">die blijft hangen</span>
            </p>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-4 z-30 flex justify-center gap-1.5">
          {STIJLEN.map((n, i) => (
            <button
              key={n}
              type="button"
              onClick={() => setStijl(i)}
              className={cn("rounded-full border px-3 py-1 font-mono text-[10.5px] transition-colors duration-300", stijl === i ? "border-white/60 bg-white text-[#0a0b10]" : "border-white/15 bg-white/[0.06] text-white/70 hover:text-white")}
            >
              {n.toLowerCase()}
            </button>
          ))}
        </div>
      </Stage>
      <style>{`@keyframes rd-drijf { from { transform: translate3d(-6%, -4%, 0) scale(1); } to { transform: translate3d(8%, 6%, 0) scale(1.15); } }`}</style>
    </div>
  );
}

/* ── 15. Meldingen ─────────────────────────────────────────────────────── */

const MELDINGEN = [
  { icon: Bell, titel: "Nieuwe aanvraag", tekst: "Sanne uit Haarlem · website + SEO" },
  { icon: CreditCard, titel: "Betaling ontvangen", tekst: "€ 1.249,00 · pakket Groei" },
  { icon: CalendarCheck, titel: "Afspraak bevestigd", tekst: "Kennismaking · donderdag 10:30" },
  { icon: Star, titel: "Nieuwe review", tekst: "★★★★★ “Supersnel en strak werk”" },
];

function MeldingDemo() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [teller, setTeller] = React.useState(3);
  const [vast, setVast] = React.useState(false);
  React.useEffect(() => {
    if (!inView || vast) return;
    const id = window.setInterval(() => setTeller((t) => t + 1), 2100);
    return () => window.clearInterval(id);
  }, [inView, vast]);
  const zichtbaar = [teller, teller - 1, teller - 2].map((t) => ({ t, m: MELDINGEN[t % MELDINGEN.length] }));
  return (
    <div ref={ref} onPointerEnter={() => setVast(true)} onPointerLeave={() => setVast(false)}>
      <Stage className="flex h-[320px] items-start justify-center p-6 pt-10">
        <ul className="relative z-30 w-full max-w-[320px] space-y-2.5">
          {zichtbaar.map(({ t, m }, i) => (
            <li
              key={t}
              className={cn(
                "flex items-center gap-3 rounded-2xl border border-line bg-surface/90 p-3 shadow-[0_18px_40px_-28px_rgba(15,20,40,0.55)] backdrop-blur transition-[opacity,transform] duration-500 dark:border-white/10 dark:bg-white/[0.06]",
                i === 0 && "enter",
              )}
              style={{ opacity: 1 - i * 0.28, transform: `scale(${1 - i * 0.03})`, ["--in-y" as string]: "-14px", ["--dur" as string]: "0.5s" }}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink text-page dark:bg-white dark:text-[#0a0b10]">
                <m.icon className="h-4 w-4" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-[12.5px] font-semibold">{m.titel}</span>
                <span className="block truncate text-[11.5px] text-ink-muted dark:text-white/55">{m.tekst}</span>
              </span>
              <span className="ml-auto self-start text-[10px] text-ink-subtle dark:text-white/40">nu</span>
            </li>
          ))}
        </ul>
      </Stage>
    </div>
  );
}

/** De tweede band: bouwstenen uit de componentenbibliotheek. */
function KaartenTwee() {
  return (
    <>
      <ShowcaseCard
        icon={
          <LijnIcoon>
            <rect x="10" y="22" width="92" height="26" rx="13" />
            <rect x="40" y="28" width="24" height="14" rx="7" fill="currentColor" fillOpacity="0.15" />
            <path d="M22 35h8M72 35h8M86 35h8" />
          </LijnIcoon>
        }
        title="Navigatie"
        code="group-hover:"
        text="Een menu dat meebeweegt: de markering glijdt soepel naar waar je wijst. Klein detail, groot verschil in gevoel."
      >
        <NavDemo />
      </ShowcaseCard>
      <ShowcaseCard
        icon={
          <LijnIcoon>
            <rect x="30" y="8" width="52" height="14" rx="7" />
            <circle cx="72" cy="15" r="4" fill="currentColor" fillOpacity="0.3" />
            <rect x="16" y="30" width="36" height="32" rx="4" />
            <rect x="60" y="30" width="36" height="32" rx="4" />
            <path d="M24 40h14M68 40h14" strokeOpacity="0.5" />
          </LijnIcoon>
        }
        title="Prijzen"
        code="peer-checked:"
        text="Prijstabellen met een schakelaar voor maandelijks of jaarlijks. De bedragen wisselen vloeiend mee."
      >
        <PrijsDemo />
      </ShowcaseCard>
      <ShowcaseCard
        icon={
          <LijnIcoon>
            <circle cx="24" cy="34" r="9" />
            <path d="M46 43l9-18 9 18z" />
            <rect x="78" y="25" width="18" height="18" rx="4" />
            <path d="M12 58h88" strokeOpacity="0.35" />
          </LijnIcoon>
        }
        title="Logo's"
        code="animate-marquee"
        text="Logobanden die rustig doorlopen, met fade aan de randen. Wijs erop en ze staan stil."
      >
        <LogoDemo />
      </ShowcaseCard>
      <ShowcaseCard
        icon={
          <LijnIcoon>
            <rect x="14" y="14" width="84" height="18" rx="5" />
            <rect x="14" y="40" width="54" height="18" rx="9" fill="currentColor" fillOpacity="0.12" />
            <path d="M78 48l5 5 9-10" />
          </LijnIcoon>
        }
        title="Formulieren"
        code="peer-focus:"
        text="Velden met zwevende labels, directe controle en een knop die laat zien dat het gelukt is. Probeer maar."
      >
        <FormDemo />
      </ShowcaseCard>
      <ShowcaseCard
        icon={
          <LijnIcoon>
            <circle cx="42" cy="34" r="18" />
            <circle cx="66" cy="38" r="20" strokeOpacity="0.5" />
            <path d="M12 62h88" strokeOpacity="0.3" />
          </LijnIcoon>
        }
        title="Achtergronden"
        code="bg-radial"
        text="Aurora, raster met spotlight of een zachte mesh: achtergronden die je hero laten opvallen zonder te schreeuwen."
      >
        <AchtergrondDemo />
      </ShowcaseCard>
      <ShowcaseCard
        icon={
          <LijnIcoon>
            <rect x="22" y="10" width="68" height="14" rx="5" />
            <rect x="18" y="29" width="76" height="14" rx="5" strokeOpacity="0.7" />
            <rect x="14" y="48" width="84" height="14" rx="5" strokeOpacity="0.4" />
          </LijnIcoon>
        }
        title="Meldingen"
        code="animate-in"
        text="Meldingen die rustig binnenschuiven en weer plaatsmaken. Perfect voor dashboards en webapps."
      >
        <MeldingDemo />
      </ShowcaseCard>
    </>
  );
}

/* ── Het raster ─────────────────────────────────────────────────────────── */

/** De zes kaarten (één ronde van de band). */
function Kaarten() {
  return (
    <>
        <ShowcaseCard
          icon={(
            <svg
                        className="h-[54px] w-auto text-ink [--site-background:#f3f4f6] dark:text-white dark:[--site-background:hsl(var(--page))]" aria-hidden="true"
                        width="112"
                        height="72"
                        viewBox="0 0 112 72"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          width="112"
                          height="72"
                          fill="var(--site-background)"
                        ></rect>
                        <path
                          d="M66.4883 54.4995L107.192 30.9995V27.9995M66.4883 54.4995L25.7852 30.9995V27.9995M66.4883 54.4995V51.4995M25.7852 27.9995L66.4883 4.49951L107.192 27.9995M25.7852 27.9995L66.4883 51.4995M107.192 27.9995L66.4883 51.4995"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M4.99414 34.9995L45.6973 11.4995L50.0289 14.0003L47.432 15.4996L45.7004 14.4999L10.1934 34.9999L41.3703 52.9999L52.6288 46.4998M4.99414 34.9995L45.6973 58.4995M4.99414 34.9995L4.9953 36.9995L45.6985 60.4995M45.6973 58.4995L45.6985 60.4995M45.6973 58.4995L59.5551 50.4987M45.6985 60.4995L61.2878 51.499M30.9766 46.9998V35.8282C30.9766 35.3036 31.224 34.8124 31.655 34.3913"
                          stroke="currentColor"
                        ></path>
                        <g filter="url(#filter0_f_457_1608)">
                          <path
                            d="M25.7852 30.9998L50.0308 17.0015M66.4883 7.49976L107.192 30.9998M66.4883 7.49976V4.49976M66.4883 7.49976L52.6277 15.5022M86.3961 34.9984L86.3972 36.9984L63.8831 49.9969M86.3961 34.9984L62.1504 48.9966M86.3961 34.9984L52.6277 15.5022M56.9542 32.9987H35.8724C35.4346 32.9987 35.0102 33.0319 34.6064 33.0941M53.4893 32.9988V27.413C53.4893 26.6319 54.586 25.9988 55.9388 25.9988H65.6137M55.2241 44.9977L76.8728 32.4988L50.0308 17.0015M50.0308 17.0015L52.6277 15.5022M43.5322 24.2488C45.2062 25.2153 45.2062 26.7823 43.5322 27.7488C41.8581 28.7153 39.144 28.7153 37.47 27.7488C35.796 26.7823 35.796 25.2153 37.47 24.2488C39.144 23.2823 41.8581 23.2823 43.5322 24.2488Z"
                            stroke="currentColor"
                            strokeOpacity="0.3"
                          ></path>
                        </g>
                        <defs>
                          <filter
                            id="filter0_f_457_1608"
                            x="23.5352"
                            y="2.49976"
                            width="85.9062"
                            height="49.9302"
                            filterUnits="userSpaceOnUse"
                            colorInterpolationFilters="sRGB"
                          >
                            <feFlood
                              floodOpacity="0"
                              result="BackgroundImageFix"
                            ></feFlood>
                            <feBlend
                              mode="normal"
                              in="SourceGraphic"
                              in2="BackgroundImageFix"
                              result="shape"
                            ></feBlend>
                            <feGaussianBlur
                              stdDeviation="1"
                              result="effect1_foregroundBlur_457_1608"
                            ></feGaussianBlur>
                          </filter>
                        </defs>
                      </svg>
          )}
          title="Filters"
          code="backdrop-filter"
          text="Wat is een website tegenwoordig zonder een paar backdrop-blurs? Wij stapelen filters tot het precies goed voelt, niet meer en niet minder."
        >
          <FiltersDemo />
        </ShowcaseCard>

        <ShowcaseCard
          icon={
            <LijnIcoon>
              <rect x="12" y="12" width="62" height="38" rx="3" />
              <path d="M6 55h74l-4 5H10z" />
              <rect x="82" y="20" width="22" height="38" rx="4" />
              <path d="M90 25h6" />
              <path d="M20 22h26M20 28h16" strokeOpacity="0.4" />
            </LijnIcoon>
          }
          title="Responsive"
          code="@container"
          text="Eén ontwerp dat zich aanpast aan elk scherm, van telefoon tot breedbeeld. Elk blok kijkt naar zijn eigen ruimte, niet alleen naar het venster."
        >
          <ResponsiveDemo />
        </ShowcaseCard>

        <ShowcaseCard
          icon={(
            <svg
                        className="h-[54px] w-auto text-ink [--site-background:#f3f4f6] dark:text-white dark:[--site-background:hsl(var(--page))]" aria-hidden="true"
                        width="112"
                        height="72"
                        viewBox="0 0 112 72"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M71.7615 59.503L94.2781 46.503C97.7457 44.501 99.4795 41.8771 99.4796 39.2531L99.4796 36.2531C99.4796 33.6291 97.7458 31.0051 94.2782 29.003C87.3429 24.999 76.0987 24.999 69.1634 29.003L46.6468 42.003C43.1791 44.0051 41.4453 46.6291 41.4453 49.2531V52.2531C41.4453 54.8771 43.1791 57.501 46.6467 59.503C53.582 63.5071 64.8262 63.5071 71.7615 59.503Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M99.4796 36.2531C99.4796 33.6291 97.7458 31.0051 94.2782 29.003C87.3429 24.999 76.0987 24.999 69.1634 29.003L46.6468 42.003C43.1791 44.0051 41.4453 46.6291 41.4453 49.2531M99.4796 36.2531C99.4796 38.8771 97.7458 41.501 94.2782 43.503L71.7615 56.503C64.8263 60.5071 53.582 60.5071 46.6468 56.503C43.1792 54.501 41.4453 51.8771 41.4453 49.2531M99.4796 36.2531L99.4796 39.2531C99.4795 41.8771 97.7457 44.501 94.2781 46.503L71.7615 59.503C64.8262 63.5071 53.582 63.5071 46.6467 59.503C43.1791 57.501 41.4453 54.8771 41.4453 52.2531V49.2531"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M71.7601 41.0028C77.2604 44.1784 86.1783 44.1784 91.6786 41.0028C94.4288 39.415 95.8039 37.3339 95.8039 35.2528V32.2528C95.8039 30.1717 94.4288 28.0906 91.6786 26.5028C86.1783 23.3272 77.2604 23.3272 71.76 26.5028C69.0165 28.0868 67.6415 30.1616 67.6348 32.2377V35.2528C67.6348 37.3339 69.0099 39.415 71.7601 41.0028Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M67.6348 32.2377C67.6281 34.3238 69.0032 36.4111 71.76 38.0028C77.2604 41.1785 86.1783 41.1785 91.6786 38.0028C94.4288 36.415 95.8039 34.3339 95.8039 32.2528M67.6348 32.2377C67.6415 30.1616 69.0165 28.0868 71.76 26.5028C77.2604 23.3272 86.1783 23.3272 91.6786 26.5028C94.4288 28.0906 95.8039 30.1717 95.8039 32.2528M67.6348 32.2377V35.2528C67.6348 37.3339 69.0099 39.415 71.7601 41.0028C77.2604 44.1784 86.1783 44.1784 91.6786 41.0028C94.4288 39.415 95.8039 37.3339 95.8039 35.2528V32.2528"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M75.2239 28.5L76.956 29.5M81.719 26.9492V28.3634M88.2141 28.5L86.4821 29.5M90.9046 32.25H88.4551M86.4827 35L88.2147 36M81.719 36.1406V37.5548M76.9553 35L75.2233 36M74.9827 32.25H72.5332M83.8841 31C85.0799 31.6904 85.0799 32.8096 83.8841 33.5C82.6884 34.1904 80.7497 34.1904 79.554 33.5C78.3583 32.8096 78.3583 31.6904 79.554 31C80.7497 30.3096 82.6884 30.3096 83.8841 31Z"
                          stroke="currentColor"
                          strokeLinecap="round"
                        ></path>
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M64.8328 29.503L42.3161 42.503C35.3809 46.5071 24.1367 46.5071 17.2014 42.503C13.7413 40.5053 12.0075 37.8883 12 35.27V32.2531C12 29.7918 13.5255 27.3305 16.5765 25.3824C17.9961 23.2104 20.98 21.4814 24.735 20.6535L39.7181 12.003C46.6533 7.99898 57.8976 7.99898 64.8328 12.003C68.3005 14.0051 70.0343 16.6291 70.0343 19.2531V22.2531C70.0342 24.8771 68.3004 27.501 64.8328 29.503Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M12 32.2531C12 29.6291 13.7338 27.0051 17.2015 25.003L39.7181 12.003C46.6534 7.99898 57.8976 7.99898 64.8328 12.003C68.3005 14.0051 70.0343 16.6291 70.0343 19.2531M12 32.2531C12 34.8771 13.7339 37.501 17.2015 39.503C24.1367 43.5071 35.3809 43.5071 42.3162 39.503L64.8329 26.503C68.3005 24.501 70.0343 21.8771 70.0343 19.2531M12 32.2531V35.27C12.0075 37.8883 13.7413 40.5053 17.2014 42.503C24.1367 46.5071 35.3809 46.5071 42.3162 42.503L64.8328 29.503C68.3004 27.501 70.0343 24.8771 70.0343 22.2531V19.2531"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M15.6738 31.2531C15.6738 35.7441 21.9797 39.3848 29.7584 39.3848C37.5371 39.3848 43.843 35.7441 43.843 31.2531L43.843 28.2531C43.843 23.762 37.5371 20.1213 29.7585 20.1213C21.9798 20.1213 15.6739 23.762 15.6739 28.2531L15.6738 31.2531Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M30.1939 23.6619L30.3702 22.9495L30.5465 23.6619C30.6235 23.973 31.0469 24.2175 31.5857 24.2619L32.8197 24.3637L31.5857 24.4655C31.0469 24.5099 30.6235 24.7543 30.5465 25.0655L30.3702 25.7779L30.1939 25.0655C30.117 24.7543 29.6936 24.5099 29.1547 24.4655L27.9207 24.3637L29.1547 24.2619C29.6936 24.2175 30.117 23.973 30.1939 23.6619Z"
                          fill="currentColor"
                        ></path>
                        <path
                          d="M35.0507 26.4584L35.2692 25.0708L35.4877 26.4584C35.5391 26.7848 35.9722 27.0481 36.5342 27.0944L37.7187 27.1921L36.5342 27.2898C35.9722 27.3361 35.5391 27.5994 35.4877 27.9258L35.2692 29.3134L35.0507 27.9258C34.9993 27.5994 34.5662 27.3361 34.0042 27.2898L32.8197 27.1921L34.0042 27.0944C34.5662 27.0481 34.9993 26.7848 35.0507 26.4584Z"
                          fill="currentColor"
                        ></path>
                        <path
                          d="M43.843 28.2531C43.843 28.2531 43.843 28.253 43.843 28.2531ZM43.843 28.2531C43.8428 32.744 37.537 36.3848 29.7585 36.3848C21.9798 36.3848 15.6739 32.7441 15.6739 28.2531M43.843 28.2531C43.843 23.762 37.5371 20.1213 29.7585 20.1213C21.9798 20.1213 15.6739 23.762 15.6739 28.2531M43.843 28.2531L43.843 31.2531C43.843 35.7441 37.5371 39.3848 29.7584 39.3848C21.9797 39.3848 15.6738 35.7441 15.6738 31.2531L15.6739 28.2531M29.7579 33.5561C24.6848 33.5561 20.5723 31.1817 20.5723 28.2528C20.5723 26.2428 22.509 24.494 25.3637 23.5945C24.6514 24.3481 24.2465 25.2125 24.2465 26.1314C24.2465 29.0604 28.359 31.4347 33.4321 31.4347C35.0238 31.4347 36.521 31.201 37.8262 30.7897C36.2682 32.4379 33.2392 33.5561 29.7579 33.5561ZM30.3702 22.9495L30.1939 23.6619C30.117 23.973 29.6936 24.2175 29.1547 24.2619L27.9207 24.3637L29.1547 24.4655C29.6936 24.5099 30.117 24.7543 30.1939 25.0655L30.3702 25.7779L30.5465 25.0655C30.6235 24.7543 31.0469 24.5099 31.5857 24.4655L32.8197 24.3637L31.5857 24.2619C31.0469 24.2175 30.6235 23.973 30.5465 23.6619L30.3702 22.9495ZM35.2692 25.0708L35.0507 26.4584C34.9993 26.7848 34.5662 27.0481 34.0042 27.0944L32.8197 27.1921L34.0042 27.2898C34.5662 27.3361 34.9993 27.5994 35.0507 27.9258L35.2692 29.3134L35.4877 27.9258C35.5391 27.5994 35.9722 27.3361 36.5342 27.2898L37.7187 27.1921L36.5342 27.0944C35.9722 27.0481 35.5391 26.7848 35.4877 26.4584L35.2692 25.0708Z"
                          stroke="currentColor"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
          )}
          title="Dark mode"
          code="dark:"
          text={
            <>
              Geen fan van felle schermen? Met <code className="font-semibold text-ink dark:text-white/80">dark:</code> voor elke kleur krijgt je website een strakke donkere modus, net als deze site. Sleep of beweeg over het scherm.
            </>
          }
        >
          <DarkModeDemo />
        </ShowcaseCard>

        <ShowcaseCard
          icon={
            <LijnIcoon>
              <rect x="14" y="22" width="46" height="26" rx="13" />
              <circle cx="47" cy="35" r="9" fill="currentColor" fillOpacity="0.15" />
              <path d="M72 26v26l6-6 5 10 4-2-5-10h8z" />
            </LijnIcoon>
          }
          title="Micro-interacties"
          code="active:scale-95"
          text="De kleine dingen maken het verschil: schakelaars, knoppen en bevestigingen die direct reageren. Zo voelt je site als een app."
        >
          <MicroDemo />
        </ShowcaseCard>

        <ShowcaseCard
          icon={(
            <svg
                        className="h-[54px] w-auto text-ink [--site-background:#f3f4f6] dark:text-white dark:[--site-background:hsl(var(--page))]" aria-hidden="true"
                        width="112"
                        height="72"
                        viewBox="0 0 112 72"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M2.73306 34L53.8286 4.50003C54.7851 3.94774 56.3361 3.94774 57.2927 4.50003L70.283 12C70.7607 12.2758 70.9999 12.6372 71.0005 12.9986V15.9986C71.0011 16.361 70.7619 16.7235 70.283 17L72.8811 15.5C73.8377 14.9477 75.3886 14.9477 76.3452 15.5L89.3356 23C89.8145 23.2765 90.0536 23.639 90.053 24.0014V26.9986C90.0536 27.361 89.8145 27.7235 89.3356 28L91.9337 26.5C92.8903 25.9477 94.4412 25.9477 95.3978 26.5L108.388 34C108.866 34.2758 109.105 34.6372 109.106 34.9986V38C109.106 38.3619 108.866 38.7239 108.388 39L95.3978 46.5C94.4412 47.0523 92.8903 47.0523 91.9337 46.5L89.3356 45C89.8145 45.2765 90.0536 45.639 90.053 46.0014V49C90.053 49.3619 89.8139 49.7239 89.3356 50L76.3452 57.5C75.3886 58.0523 73.8377 58.0523 72.8811 57.5L70.283 56C70.7607 56.2758 70.9999 56.6372 71.0005 56.9986V60C71.0005 60.3619 70.7613 60.7239 70.283 61L57.2927 68.5C56.3361 69.0523 54.7851 69.0523 53.8286 68.5L21.7856 50C21.3073 49.7239 21.0682 49.3619 21.0682 49L21.0682 46.0014C21.0676 45.6391 21.3066 45.2767 21.7852 45.0003L19.1875 46.5C18.231 47.0523 16.68 47.0523 15.7234 46.5L2.73306 39C2.25476 38.7239 2.01561 38.3619 2.01562 38V34.9986C2.01624 34.6372 2.25538 34.2758 2.73306 34Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M109.106 34.9986C109.105 34.6372 108.866 34.2758 108.388 34L95.3978 26.5C94.4412 25.9477 92.8903 25.9477 91.9337 26.5L78.9433 34C78.4644 34.2765 78.2252 34.639 78.2259 35.0014M109.106 34.9986C109.106 35.361 108.867 35.7235 108.388 36L95.3978 43.5C94.4412 44.0523 92.8903 44.0523 91.9337 43.5L78.9433 36C78.4656 35.7242 78.2265 35.3629 78.2259 35.0014M109.106 34.9986V38C109.106 38.3619 108.866 38.7239 108.388 39L95.3978 46.5C94.4412 47.0523 92.8903 47.0523 91.9337 46.5L78.9433 39C78.465 38.7239 78.2258 38.3619 78.2259 38V35.0014M90.053 46.0014C90.0536 45.639 89.8145 45.2765 89.3356 45L76.3452 37.5C75.3886 36.9477 73.8377 36.9477 72.8811 37.5L59.8907 45C59.4118 45.2765 59.1727 45.639 59.1733 46.0014M90.053 46.0014C90.0524 46.3629 89.8133 46.7242 89.3356 47L76.3452 54.5C75.3886 55.0523 73.8377 55.0523 72.8811 54.5L59.8907 47C59.4131 46.7242 59.1739 46.3629 59.1733 46.0014M90.053 46.0014V49C90.053 49.3619 89.8139 49.7239 89.3356 50L76.3452 57.5C75.3886 58.0523 73.8377 58.0523 72.8811 57.5L59.8907 50C59.4124 49.7239 59.1733 49.3619 59.1733 49V46.0014M71.0005 56.9986C70.9999 56.6372 70.7607 56.2758 70.283 56L38.2401 37.5C37.2835 36.9477 35.7326 36.9477 34.776 37.5L21.7856 45C21.3067 45.2765 21.0676 45.639 21.0682 46.0014M71.0005 56.9986C71.0011 57.361 70.7619 57.7235 70.283 58L57.2927 65.5C56.3361 66.0523 54.7851 66.0523 53.8286 65.5L21.7856 47C21.3079 46.7242 21.0688 46.3629 21.0682 46.0014M71.0005 56.9986V60C71.0005 60.3619 70.7613 60.7239 70.283 61L57.2927 68.5C56.3361 69.0523 54.7851 69.0523 53.8286 68.5L21.7856 50C21.3073 49.7239 21.0682 49.3619 21.0682 49L21.0682 46.0014M40.1207 35.0014C40.1201 34.639 40.3593 34.2765 40.8382 34L72.8811 15.5C73.8377 14.9477 75.3886 14.9477 76.3452 15.5L89.3356 23C89.8145 23.2765 90.0536 23.639 90.053 24.0014M40.1207 35.0014C40.1214 35.3629 40.3605 35.7242 40.8382 36L53.8286 43.5C54.7851 44.0523 56.3361 44.0523 57.2927 43.5L89.3356 25C89.8133 24.7242 90.0524 24.3629 90.053 24.0014M40.1207 35.0014V38C40.1207 38.3619 40.3599 38.7239 40.8382 39L53.8286 46.5C54.7851 47.0523 56.3361 47.0523 57.2927 46.5L89.3356 28C89.8145 27.7235 90.0536 27.361 90.053 26.9986V24.0014M71.0005 12.9986C70.9999 12.6372 70.7607 12.2758 70.283 12L57.2927 4.50003C56.3361 3.94774 54.7851 3.94774 53.8286 4.50003L2.73306 34C2.25538 34.2758 2.01624 34.6372 2.01563 34.9986M71.0005 12.9986C71.0011 13.361 70.7619 13.7235 70.283 14L19.1875 43.5C18.231 44.0523 16.68 44.0523 15.7234 43.5L2.73306 36C2.25416 35.7235 2.01501 35.361 2.01563 34.9986M71.0005 12.9986V15.9986C71.0011 16.361 70.7619 16.7235 70.283 17L19.1875 46.5C18.231 47.0523 16.68 47.0523 15.7234 46.5L2.73306 39C2.25476 38.7239 2.01561 38.3619 2.01562 38L2.01563 34.9986"
                          stroke="currentColor"
                        ></path>
                      </svg>
          )}
          title="CSS-grid layouts"
          code="grid-cols-3"
          text="Grid-utilities direct in de HTML maken complexe layouts overzichtelijk, op elk schermformaat. Beweeg over een tegel."
        >
          <GridDemo />
        </ShowcaseCard>

        <ShowcaseCard
          icon={
            <LijnIcoon>
              <path d="M26 54a30 30 0 1 1 60 0" />
              <path d="M32 54a24 24 0 0 1 48 0" strokeOpacity="0.35" />
              <path d="M56 54l14-18" />
              <circle cx="56" cy="54" r="3" fill="currentColor" />
            </LijnIcoon>
          }
          title="Core Web Vitals"
          code="next/image"
          text="Snel is niet genoeg, het moet meetbaar snel zijn. Bij elke oplevering toetsen we de cijfers waar Google op let."
        >
          <VitalsDemo />
        </ShowcaseCard>

        <ShowcaseCard
          icon={(
            <svg
                        className="h-[54px] w-auto text-ink [--site-background:#f3f4f6] dark:text-white dark:[--site-background:hsl(var(--page))]" aria-hidden="true"
                        width="112"
                        height="72"
                        viewBox="0 0 112 72"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <g clipPath="url(#clip0_408_5745)">
                          <rect
                            width="63"
                            height="63"
                            rx="4"
                            transform="matrix(0.866025 -0.5 0.866025 0.5 1.92969 39.814)"
                            stroke="currentColor"
                            strokeDasharray="3 3"
                          ></rect>
                          <path
                            d="M6.82052 32.0748C4.71896 30.8759 4.9198 28.8839 7.24809 27.8339L42.7856 11.8071C44.6906 10.948 47.3962 11.0195 49.1572 11.9756L100.957 40.0964C102.762 41.0766 103.015 42.6809 101.546 43.8334L73.7036 65.6789C71.933 67.0682 68.4396 67.2268 66.3145 66.0145L6.82052 32.0748Z"
                            fill="currentColor"
                            fillOpacity="0.3"
                          ></path>
                          <path
                            d="M74.1457 62.6688L101.618 43.5542C102.344 43.0493 102.721 42.4339 102.745 41.8139V38.6818C102.722 38.0961 102.384 37.5131 101.729 37.0222L56.8938 3.4116C55.3193 2.23135 52.4292 1.95847 50.2856 2.78769L13.3287 17.0838C11.9732 17.6082 11.2255 18.4488 11.1608 19.3139V22.3139C11.1111 22.9798 11.4661 23.6601 12.2601 24.2219L66.5802 62.651C68.5301 64.0305 72.1763 64.0391 74.1457 62.6688Z"
                            fill="var(--site-background)"
                          ></path>
                          <path
                            d="M102.745 38.6818C102.722 38.0961 102.384 37.5131 101.729 37.0222L56.8938 3.4116C55.3193 2.23135 52.4292 1.95847 50.2856 2.78769L13.3287 17.0838C11.9732 17.6082 11.2255 18.4488 11.1608 19.3139M102.745 38.6818C102.772 39.3459 102.395 40.0135 101.618 40.5542L74.1457 59.6688C72.1763 61.0391 68.5301 61.0305 66.5802 59.651L12.2601 21.2219C11.4661 20.6601 11.1111 19.9798 11.1608 19.3139M102.745 38.6818V41.8139C102.721 42.4339 102.344 43.0493 101.618 43.5542L74.1457 62.6688C72.1763 64.0391 68.5301 64.0305 66.5802 62.651L12.2601 24.2219C11.4661 23.6601 11.1111 22.9798 11.1608 22.3139V19.3139"
                            stroke="currentColor"
                          ></path>
                        </g>
                        <defs>
                          <clipPath id="clip0_408_5745">
                            <rect
                              width="112"
                              height="72"
                              fill="var(--site-background)"
                            ></rect>
                          </clipPath>
                        </defs>
                      </svg>
          )}
          title="3D-transforms"
          code="transform-3d"
          text="Soms zijn twee dimensies niet genoeg. Schaal, draai en verplaats elementen in 3D voor net dat beetje diepte."
        >
          <Stage className="flex h-[320px] items-center justify-center p-2">
            <div className="relative z-30">
              <TiltImageCard image="/images/3d-transform.jpeg" />
            </div>
          </Stage>
        </ShowcaseCard>

        <ShowcaseCard
          icon={(
            <svg
                      className="h-[54px] w-auto text-ink [--site-background:#f3f4f6] dark:text-white dark:[--site-background:hsl(var(--page))]" aria-hidden="true"
                      width="112"
                      height="72"
                      viewBox="0 0 112 72"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_408_5765)">
                        <path
                          d="M11.3887 58.234C11.3887 59.5912 12.2855 60.9484 14.0791 61.984C17.6663 64.055 23.4823 64.055 27.0694 61.984C28.863 60.9484 29.7598 59.5912 29.7598 58.234M11.3887 58.234C11.3887 56.8767 12.2855 55.5195 14.0791 54.484C17.6663 52.4129 23.4823 52.4129 27.0694 54.484C28.8631 55.5195 29.7598 56.8767 29.7598 58.234M11.3887 58.234V61.234C11.3887 62.5912 12.2855 63.9484 14.0791 64.984C17.6663 67.055 23.4823 67.055 27.0694 64.984C28.863 63.9484 29.7598 62.5912 29.7598 61.234V58.234"
                          stroke="currentColor"
                          strokeOpacity="0.2"
                        ></path>
                        <path
                          d="M44.3896 44.484C38.8892 41.3084 29.9714 41.3084 24.471 44.484C21.7208 46.0718 20.3457 48.1529 20.3458 50.234L20.3457 53.234C20.3457 55.3151 21.7208 57.3962 24.471 58.984C29.9713 62.1597 38.8892 62.1597 44.3896 58.984C47.1397 57.3962 48.5148 55.3151 48.5148 53.234V50.2555C48.5243 48.1673 47.1493 46.0773 44.3896 44.484Z"
                          fill="var(--site-background)"
                          fillOpacity="0.4"
                        ></path>
                        <path
                          d="M20.3458 50.234C20.3458 52.3151 21.7208 54.3962 24.471 55.984C29.9714 59.1597 38.8892 59.1597 44.3896 55.984C47.1303 54.4017 48.5054 52.3294 48.5148 50.2555M20.3458 50.234C20.3457 48.1529 21.7208 46.0718 24.471 44.484C29.9714 41.3084 38.8892 41.3084 44.3896 44.484C47.1493 46.0773 48.5243 48.1673 48.5148 50.2555M20.3458 50.234L20.3457 53.234C20.3457 55.3151 21.7208 57.3962 24.471 58.984C29.9713 62.1597 38.8892 62.1597 44.3896 58.984C47.1397 57.3962 48.5148 55.3151 48.5148 53.234V50.2555"
                          stroke="currentColor"
                          strokeOpacity="0.4"
                        ></path>
                        <path
                          d="M61.7097 34.484C54.2962 30.2038 42.2765 30.2038 34.8629 34.484C31.1562 36.6241 29.3028 39.429 29.3028 42.234L29.3027 45.234C29.3027 48.0389 31.1561 50.8439 34.8629 52.984C42.2764 57.2642 54.2961 57.2642 61.7097 52.984C65.4164 50.8439 67.2698 48.0389 67.2698 45.234V42.2104C67.2595 39.4133 65.4061 36.6181 61.7097 34.484Z"
                          fill="var(--site-background)"
                          fillOpacity="0.6"
                        ></path>
                        <path
                          d="M29.3028 42.234C29.3028 45.0389 31.1562 47.8439 34.8629 49.984C42.2765 54.2642 54.2962 54.2642 61.7097 49.984C65.4269 47.8379 67.2802 45.0232 67.2698 42.2104M29.3028 42.234C29.3028 39.429 31.1562 36.6241 34.8629 34.484C42.2765 30.2038 54.2962 30.2038 61.7097 34.484C65.4061 36.6181 67.2595 39.4133 67.2698 42.2104M29.3028 42.234L29.3027 45.234C29.3027 48.0389 31.1561 50.8439 34.8629 52.984C42.2764 57.2642 54.2961 57.2642 61.7097 52.984C65.4164 50.8439 67.2698 48.0389 67.2698 45.234V42.2104"
                          stroke="currentColor"
                          strokeOpacity="0.6"
                        ></path>
                        <path
                          d="M79.0318 24.484C69.7051 19.0992 54.5835 19.0992 45.2568 24.484C40.5934 27.1764 38.2618 30.7052 38.2618 34.234L38.2617 37.234C38.2617 40.7628 40.5934 44.2916 45.2567 46.984C54.5835 52.3688 69.705 52.3688 79.0317 46.984C83.6951 44.2916 86.0268 40.7628 86.0268 37.234L86.0268 34.234C86.0268 30.7052 83.6951 27.1764 79.0318 24.484Z"
                          fill="var(--site-background)"
                          fillOpacity="0.8"
                        ></path>
                        <path
                          d="M38.2618 34.234C38.2618 37.7628 40.5934 41.2916 45.2568 43.984C54.5835 49.3688 69.7051 49.3688 79.0318 43.984C83.6951 41.2916 86.0268 37.7628 86.0268 34.234M38.2618 34.234C38.2618 30.7052 40.5934 27.1764 45.2568 24.484C54.5835 19.0992 69.7051 19.0992 79.0318 24.484C83.6951 27.1764 86.0268 30.7052 86.0268 34.234M38.2618 34.234L38.2617 37.234C38.2617 40.7628 40.5934 44.2916 45.2567 46.984C54.5835 52.3688 69.705 52.3688 79.0317 46.984C83.6951 44.2916 86.0268 40.7628 86.0268 37.234L86.0268 34.234"
                          stroke="currentColor"
                          strokeOpacity="0.8"
                        ></path>
                        <path
                          d="M55.6487 37.9841C66.8885 44.4734 85.112 44.4734 96.3519 37.9841C101.972 34.7394 104.782 30.4867 104.782 26.2341L104.782 23.2341C104.782 18.9814 101.972 14.7287 96.3518 11.4841C85.112 4.99473 66.8885 4.99473 55.6487 11.4841C50.0287 14.7287 47.2188 18.9814 47.2188 23.2341L47.2188 26.2341C47.2188 30.4867 50.0287 34.7394 55.6487 37.9841Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M104.782 23.2341C104.782 18.9814 101.972 14.7287 96.3518 11.4841C85.112 4.99473 66.8885 4.99473 55.6487 11.4841C50.0287 14.7287 47.2188 18.9814 47.2188 23.2341M104.782 23.2341C104.782 27.4867 101.972 31.7394 96.3518 34.9841C85.112 41.4734 66.8885 41.4734 55.6487 34.9841C50.0287 31.7394 47.2187 27.4867 47.2188 23.2341M104.782 23.2341L104.782 26.2341C104.782 30.4867 101.972 34.7394 96.3519 37.9841C85.112 44.4734 66.8885 44.4734 55.6487 37.9841C50.0287 34.7394 47.2188 30.4867 47.2188 26.2341L47.2188 23.2341"
                          stroke="currentColor"
                        ></path>
                      </g>
                      <defs>
                        <clipPath id="clip0_408_5765">
                          <rect
                            width="112"
                            height="72"
                            fill="var(--site-background)"
                          ></rect>
                        </clipPath>
                      </defs>
                    </svg>
          )}
          title="Transities & animaties"
          code="ease-premium"
          text="Transities die doen wat je verwacht: een paar utilities en alles beweegt vloeiend."
        >
          <EasingDemo />
        </ShowcaseCard>

        <ShowcaseCard
          icon={(
            <svg
                      className="h-[54px] w-auto text-ink [--site-background:#f3f4f6] dark:text-white dark:[--site-background:hsl(var(--page))]" aria-hidden="true"
                      width="112"
                      height="72"
                      viewBox="0 0 112 72"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <g clipPath="url(#clip0_408_5730)">
                        <path
                          d="M51.2301 6.00001L5.33071 32.5C4.1443 33.185 3.54647 34.0811 3.53722 34.9788V38C3.53721 38.9048 4.13508 39.8097 5.33082 40.5L51.2302 67C53.6216 68.3807 57.4989 68.3807 59.8904 67L105.79 40.5C106.985 39.8097 107.583 38.9048 107.583 38L107.583 35C107.583 34.0952 106.985 33.1904 105.79 32.5L59.8903 6.00001C57.4988 4.6193 53.6215 4.6193 51.2301 6.00001Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M107.583 35C107.583 34.0952 106.985 33.1904 105.79 32.5L59.8903 6.00001C57.4988 4.6193 53.6215 4.6193 51.2301 6.00001L5.33071 32.5C4.1443 33.185 3.54647 34.0811 3.53722 34.9788M107.583 35C107.583 35.9048 106.985 36.8097 105.79 37.5L59.8903 64C57.4988 65.3807 53.6215 65.3807 51.2301 64L5.33071 37.5C4.12565 36.8043 3.52782 35.8907 3.53722 34.9788M107.583 35L107.583 38C107.583 38.9048 106.985 39.8097 105.79 40.5L59.8904 67C57.4989 68.3807 53.6216 68.3807 51.2302 67L5.33082 40.5C4.13508 39.8097 3.53721 38.9048 3.53722 38V34.9788"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M54.6946 61.9999C55.1729 62.276 55.9484 62.276 56.4267 61.9999L100.594 36.4999L56.4267 10.9999C55.9484 10.7238 55.1729 10.7237 54.6946 10.9999L10.5273 36.4999L54.6946 61.9999Z"
                          fill="url(#paint0_linear_408_5730)"
                        ></path>
                        <path
                          d="M100.593 36.4999L56.4257 10.9999C55.9474 10.7238 55.1719 10.7237 54.6936 10.9999L10.5263 36.4999M100.593 36.4999L102.325 35.4999C102.803 35.2238 102.803 34.776 102.325 34.4999L56.4257 7.99989C55.9474 7.72375 55.1719 7.72375 54.6936 7.99989L8.79427 34.4999C8.31597 34.776 8.31597 35.2237 8.79427 35.4999L10.5263 36.4999M100.593 36.4999L56.4257 61.9999C55.9474 62.276 55.1719 62.276 54.6936 61.9999L10.5263 36.4999"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M79.6783 25.5L70.152 31C69.1954 31.5523 68.4199 32.8954 68.4199 34V45C68.4199 45.5161 68.5892 45.8888 68.8672 46.0831L70.6723 47.1287C70.9847 47.3015 71.4123 47.2723 71.884 47L74.9151 45.25L76.6472 46.25L78.3792 43.25L81.4103 41.5C82.3669 40.9477 83.1424 39.6046 83.1424 38.5V27.5C83.1424 26.9318 82.9371 26.5374 82.6076 26.3635L80.8672 25.3592C80.557 25.2 80.1386 25.2342 79.6783 25.5Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M70.6723 47.1287C70.3512 46.951 70.152 46.5599 70.152 46L70.152 35C70.152 33.8954 70.9274 32.5523 71.884 32L81.4103 26.5C81.8748 26.2318 82.2966 26.1994 82.6076 26.3635M70.6723 47.1287C70.9847 47.3015 71.4123 47.2723 71.884 47L74.9151 45.25L76.6472 46.25L78.3792 43.25L81.4103 41.5C82.3669 40.9477 83.1424 39.6046 83.1424 38.5V27.5C83.1424 26.9318 82.9371 26.5374 82.6076 26.3635M70.6723 47.1287L68.8672 46.0831C68.5892 45.8888 68.4199 45.5161 68.4199 45V34C68.4199 32.8954 69.1954 31.5523 70.152 31L79.6783 25.5C80.1386 25.2342 80.557 25.2 80.8672 25.3592L82.6076 26.3635"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M71.8848 34L81.411 28.5V39.5L71.8848 45V34Z"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M39.8404 2.49999L30.3141 7.99999C29.3575 8.55227 28.582 9.89542 28.582 11V22C28.582 22.5161 28.7513 22.8888 29.0293 23.0831L30.8344 24.1287C31.1468 24.3015 31.5744 24.2723 32.0461 24L35.0772 22.25L36.8093 23.25L38.5413 20.25L41.5724 18.5C42.529 17.9477 43.3045 16.6046 43.3045 15.5V4.49998C43.3045 3.93176 43.0992 3.53737 42.7697 3.36352L41.0293 2.35916C40.7191 2.20002 40.3007 2.23421 39.8404 2.49999Z"
                          fill="var(--site-background)"
                        ></path>
                        <path
                          d="M30.8344 24.1287C30.5133 23.951 30.3141 23.5599 30.3141 23L30.3141 12C30.3141 10.8954 31.0896 9.55227 32.0461 8.99998L41.5724 3.49999C42.0369 3.23181 42.4587 3.19942 42.7697 3.36352M30.8344 24.1287C31.1468 24.3015 31.5744 24.2723 32.0461 24L35.0772 22.25L36.8093 23.25L38.5413 20.25L41.5724 18.5C42.529 17.9477 43.3045 16.6046 43.3045 15.5V4.49998C43.3045 3.93176 43.0992 3.53737 42.7697 3.36352M30.8344 24.1287L29.0293 23.0831C28.7513 22.8888 28.582 22.5161 28.582 22V11C28.582 9.89542 29.3575 8.55227 30.3141 7.99999L39.8404 2.49999C40.3007 2.23421 40.7191 2.20002 41.0293 2.35916L42.7697 3.36352"
                          stroke="currentColor"
                        ></path>
                        <path
                          d="M32.0469 11L41.5732 5.5V16.5L32.0469 22V11Z"
                          fill="currentColor"
                          fillOpacity="0.75"
                          stroke="currentColor"
                        ></path>
                      </g>
                      <defs>
                        <linearGradient
                          id="paint0_linear_408_5730"
                          x1="10.501"
                          y1="36"
                          x2="55.5607"
                          y2="62.207"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="currentColor" stopOpacity="0.75"></stop>
                          <stop offset="1" stopColor="var(--site-background)"></stop>
                        </linearGradient>
                        <clipPath id="clip0_408_5730">
                          <rect
                            width="112"
                            height="72"
                            fill="var(--site-background)"
                          ></rect>
                        </clipPath>
                      </defs>
                    </svg>
          )}
          title="Verlopen"
          code="bg-linear-to-r"
          text="Geen ingewikkelde syntax meer: zijdezachte kleurverlopen met een paar utility-klassen."
        >
          <GradientDemo />
        </ShowcaseCard>
    </>
  );
}

/** React 18 kent `inert` nog niet als prop; als attribuut werkt hij wel. */
const INERT = { inert: "" } as unknown as React.HTMLAttributes<HTMLDivElement>;

/**
 * Telefoon: een rij om zelf door te vegen (met stippen). Tablet en groter: een
 * lopende band over de volle breedte die stilstaat zodra je erop wijst of er
 * met het toetsenbord in zit, met een pauzeknop. De tweede ronde maakt de lus
 * naadloos en is onzichtbaar voor voorleessoftware en de Tab-toets.
 */
/** Eén lopende band (vanaf tablet), of een veegrij op telefoon. */
function Band({ children, omgekeerd = false, duur, gepauzeerd }: { children: React.ReactNode; omgekeerd?: boolean; duur: string; gepauzeerd: boolean }) {
  return (
    <div className="md:mask-fade-x md:overflow-hidden">
      <div
        className={cn(
          "swipe-row md:flex md:w-max md:animate-marquee-x md:py-3 md:hover:[animation-play-state:paused] md:focus-within:[animation-play-state:paused] motion-reduce:md:animate-none",
          gepauzeerd && "md:[animation-play-state:paused]",
        )}
        style={{ ["--marquee-duration" as string]: duur, ["--swipe-w" as string]: "88%", animationDirection: omgekeerd ? "reverse" : undefined }}
      >
        {children}
        <div className="hidden md:contents motion-reduce:md:hidden" aria-hidden {...INERT}>
          {children}
        </div>
      </div>
      <SwipeDots />
    </div>
  );
}

/**
 * Telefoon: twee rijen om zelf door te vegen (met stippen). Tablet en groter:
 * twee lopende banden over de volle breedte, de tweede de andere kant op. Ze
 * staan stil zodra je erop wijst of er met het toetsenbord in zit, en met de
 * pauzeknop. De tweede ronde per band maakt de lus naadloos en is onzichtbaar
 * voor voorleessoftware en de Tab-toets.
 */
export default function FeatureShowcaseGrid() {
  const [gepauzeerd, setGepauzeerd] = React.useState(false);
  return (
    <div className="space-y-6 px-5 sm:px-6 md:space-y-2 md:px-0">
      <Band duur="150s" gepauzeerd={gepauzeerd}>
        <Kaarten />
      </Band>
      <Band duur="120s" omgekeerd gepauzeerd={gepauzeerd}>
        <KaartenTwee />
      </Band>
      <div className="mt-6 hidden justify-center md:flex motion-reduce:md:hidden">
        <button
          type="button"
          onClick={() => setGepauzeerd((p) => !p)}
          aria-label={gepauzeerd ? "Laat de kaarten weer lopen" : "Zet de lopende kaarten stil"}
          className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-ink-muted backdrop-blur transition-colors duration-300 hover:border-line-strong hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
        >
          {gepauzeerd ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
