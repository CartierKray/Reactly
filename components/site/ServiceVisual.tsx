/**
 * components/site/ServiceVisual.tsx  (Server Component)
 *
 * Per dienst een klein, eigen "productbeeld", zoals Apple zijn functies laat
 * zien: een browser met een knop waar de cursor naartoe gaat, een code-editor,
 * een zoekresultaat op #1, een ROAS-kaart, posts, merkkleuren, een
 * productkaart, een A/B-test en een chatgesprek. Pure HTML en CSS in de
 * kleuren van het thema: geen afbeeldingen, geen JavaScript, scherp op elk
 * scherm. Bij hover komt het beeld net iets omhoog.
 */

import { Heart, MousePointer2, Plus, Search, ShoppingBag, Sparkles, TrendingUp } from "lucide-react";

import { Wordmark } from "./Brand";
import { cn } from "@/lib/utils";

/** Een los UI-kaartje op het podium. */
const kaart =
  "rounded-xl border border-line bg-surface shadow-[0_16px_36px_-22px_rgb(0_0_0/0.45)] dark:shadow-[0_16px_36px_-18px_rgb(0_0_0/0.95)]";
const balk = "block h-1.5 rounded-full bg-ink/10";

const VISUALS: Record<string, () => React.ReactNode> = {
  webdesign: () => (
    <div className={cn(kaart, "relative w-[80%] max-w-[300px] overflow-hidden")}>
      <div className="flex items-center gap-1 border-b border-line px-3 py-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 rounded-full bg-ink/15" />
        ))}
        <span className="ml-2 h-1.5 w-20 rounded-full bg-ink/[0.08]" />
      </div>
      <div className="p-3.5">
        <span className="block h-2 w-2/3 rounded-full bg-ink/80" />
        <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-ink/20" />
        <span className="mt-3 inline-block h-4 w-16 rounded-full bg-brand" />
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-8 rounded-md bg-ink/[0.06]" />
          ))}
        </div>
      </div>
      <MousePointer2 className="absolute bottom-5 right-7 h-4 w-4 fill-ink text-surface drop-shadow transition-transform duration-700 ease-premium group-hover:-translate-x-[118px] group-hover:-translate-y-[34px]" />
    </div>
  ),

  development: () => (
    <div className="relative w-[82%] max-w-[300px]">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0b0c11] font-mono text-[10px] leading-[1.75] text-white/55 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.8)]">
        <div className="flex items-center gap-1 border-b border-white/10 px-3 py-2">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-white/20" />
          ))}
          <span className="ml-2 text-[9px] text-white/40">page.tsx</span>
        </div>
        <pre className="overflow-hidden px-3.5 py-3">
          <span className="text-white/90">export default function</span> Home() {"{"}
          {"\n"}
          {"  "}
          <span className="text-white/90">return</span> &lt;<span className="text-white">Hero</span> snel /&gt;
          {"\n"}
          {"}"}
        </pre>
      </div>
      <span className={cn(kaart, "absolute -bottom-4 -right-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold text-ink")}>
        <span className="h-1.5 w-1.5 rounded-full bg-success" />
        Performance 100
      </span>
    </div>
  ),

  seo: () => (
    <div className="w-[82%] max-w-[300px] space-y-2">
      <div className={cn(kaart, "flex items-center gap-2 rounded-full px-3 py-2 text-[10.5px] text-ink-muted")}>
        <Search className="h-3.5 w-3.5" />
        webdesign amsterdam
      </div>
      <div className={cn(kaart, "p-3 transition-transform duration-700 ease-premium group-hover:-translate-y-0.5")}>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-ink px-1.5 py-0.5 text-[9px] font-bold text-page">#1</span>
          <span className="text-[10px] text-ink-subtle">reactly.nl</span>
        </div>
        <p className="mt-1.5 text-[11.5px] font-semibold text-ink">Webdesign dat converteert</p>
        <span className={cn(balk, "mt-2 w-full")} />
        <span className={cn(balk, "mt-1 w-4/5")} />
      </div>
      <div className={cn(kaart, "p-3 opacity-50")}>
        <span className={cn(balk, "w-1/3")} />
        <span className={cn(balk, "mt-2 w-full")} />
      </div>
    </div>
  ),

  advertising: () => (
    <div className={cn(kaart, "w-[78%] max-w-[280px] p-4")}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-ink-subtle">ROAS</p>
          <p className="mt-0.5 text-[1.7rem] font-semibold leading-none tracking-[-0.03em] text-ink">4,2×</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-semibold text-success">
          <TrendingUp className="h-3 w-3" />
          +38% leads
        </span>
      </div>
      <svg viewBox="0 0 200 48" className="mt-3 h-12 w-full text-ink" preserveAspectRatio="none">
        <defs>
          <linearGradient id="sv-roas" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="currentColor" stopOpacity="0.16" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0 42 L25 38 L50 40 L75 30 L100 32 L125 22 L150 24 L175 12 L200 7 L200 48 L0 48 Z" fill="url(#sv-roas)" />
        <polyline points="0,42 25,38 50,40 75,30 100,32 125,22 150,24 175,12 200,7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  ),

  social: () => (
    <div className="relative h-[150px] w-[78%] max-w-[270px]">
      {[
        { pos: "left-0 top-4 -rotate-6", label: "Meta", likes: "2,4k" },
        { pos: "left-1/2 top-0 z-10 -translate-x-1/2", label: "TikTok", likes: "18k" },
        { pos: "right-0 top-4 rotate-6", label: "LinkedIn", likes: "940" },
      ].map((p) => (
        <div key={p.label} className={cn(kaart, "absolute w-[42%] p-1.5 transition-transform duration-700 ease-premium group-hover:-translate-y-1", p.pos)}>
          <div className={cn("aspect-[4/5] rounded-lg bg-gradient-to-br", p.label === "TikTok" ? "from-ink/80 via-ink/55 to-ink/30" : "from-ink/20 via-ink/10 to-ink/[0.04]")} />
          <div className="mt-1.5 flex items-center justify-between px-0.5 text-[9px] text-ink-muted">
            <span className="font-semibold text-ink">{p.label}</span>
            <span className="inline-flex items-center gap-0.5">
              <Heart className="h-2.5 w-2.5 fill-current" />
              {p.likes}
            </span>
          </div>
        </div>
      ))}
    </div>
  ),

  branding: () => (
    <div className="flex w-[80%] max-w-[290px] items-stretch gap-2.5">
      <div className={cn(kaart, "flex flex-1 flex-col items-center justify-center py-5")}>
        <Wordmark className="text-[1.9rem] text-ink" />
        <span className="mt-2.5 text-[9px] font-medium uppercase tracking-[0.22em] text-ink-subtle">Logo · huisstijl</span>
      </div>
      <div className="flex w-[36%] flex-col gap-2">
        {["bg-[#0a0b10]", "bg-[#c2b293]", "bg-[#d9dbe0]"].map((c) => (
          <span key={c} className={cn("flex-1 rounded-lg border border-line shadow-[0_10px_24px_-18px_rgb(0_0_0/0.5)]", c)} />
        ))}
      </div>
    </div>
  ),

  ecommerce: () => (
    <div className="relative w-[84%] max-w-[270px]">
      <div className={cn(kaart, "flex gap-3 p-3")}>
        <div className="h-16 w-16 shrink-0 rounded-lg bg-gradient-to-br from-ink/25 to-ink/[0.06]" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11.5px] font-semibold text-ink">Sneaker Pro</p>
          <p className="truncate text-[10px] text-ink-subtle">Maat 42 · Zwart</p>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="whitespace-nowrap text-[12px] font-semibold text-ink">€ 89,95</span>
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-page">
              <Plus className="h-3 w-3" strokeWidth={2.6} />
            </span>
          </div>
        </div>
      </div>
      <div className={cn(kaart, "absolute -bottom-6 -right-3 flex items-center gap-2 whitespace-nowrap px-3 py-2 text-[10px] font-medium text-ink transition-transform duration-700 ease-premium group-hover:-translate-y-1")}>
        <ShoppingBag className="h-3.5 w-3.5" />
        Nieuwe bestelling · € 179,90
      </div>
    </div>
  ),

  conversie: () => (
    <div className={cn(kaart, "w-[78%] max-w-[280px] p-4")}>
      <p className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-ink-subtle">A/B-test · aanvragen</p>
      {[
        { l: "A", v: "2,1%", w: "46%", win: false },
        { l: "B", v: "3,4%", w: "76%", win: true },
      ].map((r) => (
        <div key={r.l} className="mt-3 flex items-center gap-2.5">
          <span className={cn("grid h-6 w-6 place-items-center rounded-md text-[10px] font-bold", r.win ? "bg-ink text-page" : "bg-ink/10 text-ink-muted")}>{r.l}</span>
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-ink/[0.07]">
            <div className={cn("h-full rounded-full transition-[width] duration-1000 ease-premium", r.win ? "bg-ink group-hover:!w-[84%]" : "bg-ink/30")} style={{ width: r.w }} />
          </div>
          <span className="w-9 text-right text-[11px] font-semibold text-ink tabular-nums">{r.v}</span>
        </div>
      ))}
      <p className="mt-3 text-[10.5px] font-semibold text-success">+62% meer aanvragen met B</p>
    </div>
  ),

  ai: () => (
    <div className="w-[82%] max-w-[290px] space-y-2">
      <div className="ml-auto w-fit max-w-[82%] rounded-2xl rounded-br-md bg-ink px-3 py-2 text-[11px] leading-snug text-page">Hebben jullie morgen nog plek?</div>
      <div className={cn(kaart, "flex w-fit max-w-[90%] items-start gap-2 rounded-2xl rounded-bl-md px-3 py-2")}>
        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
        <span className="text-[11px] leading-snug text-ink">Ja! Morgen om 10:30 kan. Zal ik hem voor je vastzetten?</span>
      </div>
      <div className="flex items-center gap-1 pl-2">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-1.5 w-1.5 animate-pulse rounded-full bg-ink/30" style={{ animationDelay: `${i * 160}ms` }} />
        ))}
      </div>
    </div>
  ),
};

export function ServiceVisual({ id, className, groot = false }: { id: string; className?: string; /** Groter beeld (middenpodium). */ groot?: boolean }) {
  const beeld = VISUALS[id];
  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden bg-surface-sunken", className)}>
      <div className="absolute inset-0 bg-[radial-gradient(90%_75%_at_50%_0%,rgb(var(--glow-rgb)/0.10),transparent_72%)]" />
      <div className="bg-dot-pattern absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(70%_70%_at_50%_45%,#000,transparent)]" />
      <div className={cn("absolute inset-0 grid place-items-center p-6 transition-transform duration-700 ease-premium group-hover:-translate-y-1", groot && "scale-[1.1] md:scale-[1.15] xl:scale-[1.25]")}>
        {beeld ? beeld() : null}
      </div>
    </div>
  );
}
