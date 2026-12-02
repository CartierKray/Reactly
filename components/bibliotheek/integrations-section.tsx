import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Integrations Section
 *
 * Een blok over koppelingen: links de uitleg, rechts een raster tegels
 * rond je eigen logo in het midden. Lichtpulsen lopen over de lijnen naar
 * het hart en de tegels lichten op bij hover. Puur CSS.
 */

export interface Integration {
  name: string;
  icon: React.ReactNode;
  color?: string;
}

export interface IntegrationsSectionProps extends React.HTMLAttributes<HTMLElement> {
  eyebrow?: string;
  title?: string;
  text?: string;
  /** Acht koppelingen rond het midden. */
  integrations: Integration[];
  /** Je eigen logo in het midden. */
  center?: React.ReactNode;
  action?: React.ReactNode;
}

const PLEKKEN = [0, 1, 2, 3, 5, 6, 7, 8];

export function IntegrationsSection({
  eyebrow = "Koppelingen",
  title = "Werkt met de tools die je al gebruikt",
  text = "Van je boekhouding tot je mailinglijst: alles praat met elkaar, zodat je nooit meer dubbel werk doet.",
  integrations,
  center,
  action,
  className,
  ...props
}: IntegrationsSectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:text-white/45">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">{title}</h2>
          <p className="mt-4 leading-relaxed text-neutral-600 dark:text-white/60">{text}</p>
          {action && <div className="mt-6">{action}</div>}
        </div>
        <div className="relative mx-auto grid w-full max-w-sm grid-cols-3 gap-4">
          <svg aria-hidden viewBox="0 0 300 300" className="pointer-events-none absolute inset-0 size-full text-neutral-200 dark:text-white/10" preserveAspectRatio="none">
            {[
              [50, 50],
              [150, 50],
              [250, 50],
              [50, 150],
              [250, 150],
              [50, 250],
              [150, 250],
              [250, 250],
            ].map(([x, y], i) => (
              <g key={i}>
                <line x1={x} y1={y} x2="150" y2="150" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                <line
                  x1={x}
                  y1={y}
                  x2="150"
                  y2="150"
                  stroke="#6366f1"
                  strokeWidth="2"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="0.18 1"
                  vectorEffect="non-scaling-stroke"
                  className="motion-safe:animate-integration-pulse"
                  style={{ animationDelay: `${i * 0.35}s` }}
                />
              </g>
            ))}
          </svg>
          {Array.from({ length: 9 }, (_, plek) => {
            if (plek === 4)
              return (
                <div key="midden" className="relative z-10 grid aspect-square place-items-center rounded-3xl bg-neutral-950 text-3xl font-bold italic text-white shadow-[0_0_40px_-8px_rgba(99,102,241,0.7)] dark:bg-white dark:text-neutral-950">
                  {center ?? "R"}
                </div>
              );
            const item = integrations[PLEKKEN.indexOf(plek)];
            if (!item) return <div key={plek} />;
            return (
              <div
                key={plek}
                title={item.name}
                className="group relative z-10 grid aspect-square place-items-center rounded-3xl border border-neutral-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-white/10 dark:bg-neutral-900 [&_svg]:size-7"
                style={{ color: item.color }}
              >
                {item.icon}
                <span className="absolute -bottom-6 text-[11px] font-medium text-neutral-500 opacity-0 transition-opacity group-hover:opacity-100 dark:text-white/50">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
