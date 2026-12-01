"use client";

/**
 * components/site/home/ProcessSteps.tsx
 *
 * De vier stappen van de werkwijze. Elke stap heeft een eigen kleur (van
 * blauw naar groen: op weg naar het doel), een groot stapnummer als
 * watermerk en onderin wat de stap oplevert. Op desktop loopt er een rail
 * met vier knooppunten boven de kaarten die meegroeit met de actieve stap.
 *
 * Beweging: de stappen lichten om de beurt op (lichtrand in de eigen kleur,
 * voortgangslijn onderin), alleen als het blok in beeld is en niet als je er
 * zelf met de muis op staat. Wijzen of focussen kiest de stap. Op telefoon
 * een veegrij.
 */

import * as React from "react";
import { CheckCircle2, Code2, MessagesSquare, PenTool, Rocket } from "lucide-react";

import { SwipeDots } from "../SwipeDots";
import { cn } from "@/lib/utils";

const ICONEN = [MessagesSquare, PenTool, Code2, Rocket];
/** Van blauw via paars en indigo naar groen. */
const TONEN = ["14 165 233", "139 92 246", "99 102 241", "16 185 129"];
/** Wat elke stap oplevert (uit de teksten van de stappen zelf). */
const UITKOMST = ["Voorstel binnen 24 uur", "Van wireframe tot design", "Next.js en Tailwind CSS", "SEO, ads en heldere data"];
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

  const deel = steps.length > 1 ? actief / (steps.length - 1) : 0;

  return (
    <>
      {/* Rail met knooppunten (desktop): loopt mee met de actieve stap. */}
      <div aria-hidden className="relative mt-16 hidden lg:mt-20 lg:block">
        <span className="absolute left-[calc((100%-3.75rem)/8)] right-[calc((100%-3.75rem)/8)] top-1/2 h-px -translate-y-1/2 bg-line" />
        <span
          className="absolute left-[calc((100%-3.75rem)/8)] top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[linear-gradient(90deg,rgb(14_165_233),rgb(139_92_246),rgb(99_102_241),rgb(16_185_129))] shadow-[0_0_14px_rgb(99_102_241/0.45)] transition-[width] duration-700 ease-premium"
          style={{ width: `calc((100% - (100% - 3.75rem) / 4) * ${deel})` }}
        />
        <div className="relative grid grid-cols-4 gap-5">
          {steps.map((s, i) => (
            <div key={s.title} className="flex justify-center" style={{ ["--tone" as string]: TONEN[i % TONEN.length] }}>
              <span
                className={cn(
                  "grid h-9 w-9 place-items-center rounded-full border text-[12px] font-semibold tabular-nums transition-[background-color,border-color,color,box-shadow,transform] duration-700 ease-premium",
                  i <= actief
                    ? "border-transparent bg-[rgb(var(--tone))] text-white shadow-[0_0_0_6px_rgb(var(--tone)/0.14),0_10px_24px_-8px_rgb(var(--tone)/0.8)]"
                    : "border-line bg-surface text-ink-subtle",
                  i === actief && "scale-110",
                )}
              >
                {i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      <ol
        ref={ref}
        onPointerLeave={() => setVast(false)}
        className="swipe-row mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:mt-7 lg:grid-cols-4 lg:gap-5"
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
              style={{ ["--tone" as string]: TONEN[i % TONEN.length] }}
              className={cn(
                "group relative isolate flex flex-col rounded-[1.75rem] border bg-surface p-7 outline-none transition-[transform,border-color,box-shadow] duration-700 ease-premium focus-visible:ring-2 focus-visible:ring-[rgb(var(--tone)/0.5)]",
                aan
                  ? "-translate-y-1.5 border-transparent shadow-[0_36px_80px_-42px_rgb(var(--tone)/0.85)]"
                  : "border-line shadow-[0_16px_40px_-34px_rgba(15,20,40,0.35)]",
              )}
            >
              {/* Lichtrand in de eigen kleur, buiten de knip-laag zodat hij niet wegvalt. */}
              <span
                aria-hidden
                className={cn("toon-rand pointer-events-none absolute -inset-px rounded-[calc(1.75rem+1px)] transition-opacity duration-700", aan ? "opacity-100" : "opacity-0")}
              />

              {/* Decor: licht, watermerk en voortgang, geknipt op de ronde hoeken. */}
              <span aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
                <span
                  className={cn(
                    "absolute -right-16 -top-20 h-60 w-60 rounded-full bg-[radial-gradient(closest-side,rgb(var(--tone)/0.2),transparent)] transition-opacity duration-700",
                    aan ? "opacity-100" : "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute -bottom-7 -right-1 select-none bg-[linear-gradient(180deg,rgb(var(--tone)/0.26),rgb(var(--tone)/0)_78%)] bg-clip-text text-[8.5rem] font-semibold leading-none tracking-[-0.06em] text-transparent transition-opacity duration-700",
                    aan ? "opacity-100" : "opacity-45",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="absolute inset-x-0 bottom-0 h-[3px] bg-ink/[0.05] dark:bg-white/[0.06]">
                  <span
                    key={aan ? `aan-${actief}` : "uit"}
                    className={cn(
                      "block h-full origin-left bg-[rgb(var(--tone))]",
                      aan ? (vast || rust ? "scale-x-100" : "animate-[rd-stap_3.2s_linear_forwards]") : "scale-x-0",
                    )}
                  />
                </span>
              </span>

              <div className="flex items-center justify-between gap-4">
                <span
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors duration-700",
                    aan ? "bg-[rgb(var(--tone))] text-white shadow-[0_8px_20px_-8px_rgb(var(--tone)/0.9)]" : "bg-ink/[0.06] text-ink-muted dark:bg-white/[0.07]",
                  )}
                >
                  Stap {i + 1}
                </span>
                {laatste ? (
                  <CheckCircle2
                    className={cn("h-7 w-7 transition-[transform,color] duration-700 ease-premium", aan ? "scale-110 text-[rgb(var(--tone))]" : "text-ink/25")}
                    strokeWidth={1.8}
                    aria-hidden
                  />
                ) : (
                  <svg
                    viewBox="0 0 56 16"
                    aria-hidden
                    className={cn("h-4 w-14 transition-[transform,color] duration-700 ease-premium", aan ? "translate-x-1.5 text-[rgb(var(--tone))]" : "text-ink/25")}
                  >
                    <path d="M0 8h44.5m0 0-4.5-4m4.5 4-4.5 4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>

              <span
                className={cn(
                  "mt-9 grid h-12 w-12 place-items-center rounded-2xl border transition-[background-color,border-color,color,box-shadow] duration-700",
                  aan
                    ? "border-transparent bg-[rgb(var(--tone))] text-white shadow-[0_14px_30px_-12px_rgb(var(--tone)/0.95)]"
                    : "border-[rgb(var(--tone)/0.22)] bg-[linear-gradient(145deg,rgb(var(--tone)/0.14),rgb(var(--tone)/0.04))] text-[rgb(var(--tone))]",
                )}
              >
                <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden />
              </span>
              <h3 className="mt-5 text-[1.3rem] font-semibold tracking-[-0.02em] text-ink">{s.title}</h3>
              <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-ink-muted">{s.text}</p>

              <p
                className={cn(
                  "mt-7 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-[11.5px] font-medium transition-colors duration-700",
                  aan ? "border-[rgb(var(--tone)/0.4)] bg-surface text-ink" : "border-line bg-surface text-ink-muted",
                )}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[rgb(var(--tone))] shadow-[0_0_8px_rgb(var(--tone)/0.9)]" />
                {UITKOMST[i % UITKOMST.length]}
              </p>
            </li>
          );
        })}
      </ol>
      <SwipeDots />
      <style>{`@keyframes rd-stap { from { transform: scaleX(0); } to { transform: scaleX(1); } }`}</style>
    </>
  );
}
