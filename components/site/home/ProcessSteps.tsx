"use client";

/**
 * components/site/home/ProcessSteps.tsx
 *
 * De vier stappen van de werkwijze, zoals "In drie stappen geregeld" op
 * BeterLease: elke kaart een STAP-label met een lange pijl naar de volgende,
 * de labels lopen op van inkt naar het merkaccent, en de laatste stap krijgt
 * een vinkje. Met beweging: de stappen lichten om de beurt op (met een
 * voortgangslijn onderin de kaart en een pijl die meeschuift), alleen als het
 * blok in beeld is en niet als je er zelf met de muis op staat. Wijzen of
 * focussen kiest de stap. Op telefoon een veegrij.
 */

import * as React from "react";
import { CheckCircle2, Code2, MessagesSquare, PenTool, Rocket } from "lucide-react";

import { SwipeDots } from "../SwipeDots";
import { cn } from "@/lib/utils";

const ICONEN = [MessagesSquare, PenTool, Code2, Rocket];
/** Van inkt naar het merkaccent: de stappen lopen op naar het doel. */
const LABELS = [
  "bg-ink text-page",
  "bg-ink/80 text-page",
  "bg-ink/60 text-page",
  "bg-brand text-white dark:text-[#0a0b10]",
];
const DUUR = 3200;

export default function ProcessSteps({ steps }: { steps: { title: string; text: string }[] }) {
  const ref = React.useRef<HTMLOListElement>(null);
  const [actief, setActief] = React.useState(0);
  const [inBeeld, setInBeeld] = React.useState(false);
  const [vast, setVast] = React.useState(false);
  const [rust, setRust] = React.useState(false);

  React.useEffect(() => {
    setRust(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setInBeeld(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  React.useEffect(() => {
    if (!inBeeld || vast || rust) return;
    const id = window.setTimeout(() => setActief((i) => (i + 1) % steps.length), DUUR);
    return () => window.clearTimeout(id);
  }, [actief, inBeeld, vast, rust, steps.length]);

  return (
    <>
      <ol
        ref={ref}
        onPointerLeave={() => setVast(false)}
        className="swipe-row mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-5"
        style={{ ["--swipe-w" as string]: "80%" }}
      >
        {steps.map((s, i) => {
          const Icon = ICONEN[i % ICONEN.length];
          const aan = i === actief;
          const laatste = i === steps.length - 1;
          return (
            <li
              key={s.title}
              tabIndex={0}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                setVast(true);
                setActief(i);
              }}
              onFocus={() => setActief(i)}
              aria-current={aan ? "step" : undefined}
              className={cn(
                "group relative flex flex-col overflow-hidden rounded-[1.75rem] border bg-surface p-7 outline-none transition-[transform,border-color,box-shadow] duration-700 ease-premium focus-visible:ring-2 focus-visible:ring-brand/40",
                aan
                  ? "-translate-y-1 border-ink/20 shadow-[0_34px_70px_-40px_rgb(var(--glow-rgb)/0.9)] dark:border-white/20"
                  : "border-line shadow-[0_16px_40px_-34px_rgba(15,20,40,0.35)]",
              )}
            >
              {/* Zacht licht in de actieve kaart. */}
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/0.18),transparent)] transition-opacity duration-700",
                  aan ? "opacity-100" : "opacity-0",
                )}
              />

              <div className="relative flex items-center justify-between gap-4">
                <span className={cn("rounded-full px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em]", LABELS[i % LABELS.length])}>
                  Stap {i + 1}
                </span>
                {laatste ? (
                  <CheckCircle2 className={cn("h-7 w-7 text-brand transition-transform duration-700 ease-premium", aan && "scale-110")} strokeWidth={1.8} aria-hidden />
                ) : (
                  <svg viewBox="0 0 56 16" aria-hidden className={cn("h-4 w-14 transition-[transform,color] duration-700 ease-premium", aan ? "translate-x-1.5 text-ink" : "text-ink/25")}>
                    <path d="M0 8h44.5m0 0-4.5-4m4.5 4-4.5 4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>

              <span
                className={cn(
                  "relative mt-9 grid h-12 w-12 place-items-center rounded-2xl border transition-colors duration-700",
                  aan ? "border-transparent bg-ink text-page" : "border-line bg-surface-sunken text-ink",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              </span>
              <h3 className="relative mt-5 text-[1.3rem] font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
              <p className="relative mt-3 text-[13.5px] leading-relaxed text-ink-muted">{s.text}</p>

              {/* Voortgang van de actieve stap. */}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-ink/[0.05] dark:bg-white/[0.06]">
                <span
                  key={aan ? `aan-${actief}` : "uit"}
                  className={cn("block h-full origin-left bg-ink dark:bg-brand", aan ? (vast || rust ? "scale-x-100" : "animate-[rd-stap_3.2s_linear_forwards]") : "scale-x-0")}
                />
              </span>
            </li>
          );
        })}
      </ol>
      <SwipeDots />
      <style>{`@keyframes rd-stap { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
    </>
  );
}
