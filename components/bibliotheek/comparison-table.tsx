import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Comparison Table
 *
 * Een vergelijkingstabel voor pakketten: kolommen per plan met prijs en
 * knop, rijen per kenmerk in groepen, met vinkjes, streepjes of tekst. Eén
 * plan licht op als aanbevolen. Scrolt zijwaarts op kleine schermen.
 */

export interface Plan {
  name: string;
  price: string;
  period?: string;
  href?: string;
  highlighted?: boolean;
}

export interface FeatureGroup {
  group: string;
  rows: { feature: string; values: (boolean | string)[] }[];
}

export interface ComparisonTableProps extends React.HTMLAttributes<HTMLDivElement> {
  plans: Plan[];
  features: FeatureGroup[];
  cta?: string;
}

function Waarde({ v }: { v: boolean | string }) {
  if (v === true)
    return (
      <svg viewBox="0 0 24 24" className="mx-auto size-5 text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="Inbegrepen">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    );
  if (v === false)
    return (
      <span role="img" aria-label="Niet inbegrepen" className="mx-auto block h-px w-3 bg-neutral-300 dark:bg-white/25" />
    );
  return <span className="text-sm text-neutral-700 dark:text-white/75">{v}</span>;
}

export function ComparisonTable({ plans, features, cta = "Kies", className, ...props }: ComparisonTableProps) {
  const uitgelicht = plans.findIndex((p) => p.highlighted);
  return (
    <div className={cn("w-full overflow-x-auto", className)} {...props}>
      <table className="w-full min-w-[40rem] border-separate border-spacing-0 text-left">
        <thead>
          <tr>
            <th scope="col" className="w-[34%] pb-6 align-bottom text-sm font-medium text-neutral-500 dark:text-white/45">
              Vergelijk de pakketten
            </th>
            {plans.map((p, i) => (
              <th key={p.name} scope="col" className={cn("px-4 pb-6 pt-5 text-center align-bottom", i === uitgelicht && "rounded-t-3xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950")}>
                {i === uitgelicht && <span className="mb-2 inline-block rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider dark:bg-neutral-950/10">Aanbevolen</span>}
                <span className="block text-sm font-semibold">{p.name}</span>
                <span className="mt-1 block text-2xl font-semibold tracking-tight">
                  {p.price}
                  {p.period && <span className={cn("text-sm font-normal", i === uitgelicht ? "opacity-70" : "text-neutral-500 dark:text-white/45")}> {p.period}</span>}
                </span>
                <a
                  href={p.href ?? "#"}
                  className={cn(
                    "mt-4 inline-flex h-9 w-full items-center justify-center rounded-xl text-sm font-medium transition",
                    i === uitgelicht ? "bg-white text-neutral-950 hover:bg-white/90 dark:bg-neutral-950 dark:text-white dark:hover:bg-neutral-800" : "border border-neutral-200 text-neutral-900 hover:bg-neutral-50 dark:border-white/15 dark:text-white dark:hover:bg-white/5",
                  )}
                >
                  {cta} {p.name}
                </a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {features.map((g) => (
            <React.Fragment key={g.group}>
              <tr>
                <th scope="colgroup" colSpan={plans.length + 1} className="pb-2 pt-6 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500 dark:text-white/45">
                  {g.group}
                </th>
              </tr>
              {g.rows.map((r, ri) => (
                <tr key={r.feature}>
                  <th scope="row" className="border-t border-neutral-100 py-3.5 pr-4 text-sm font-normal text-neutral-700 dark:border-white/[0.06] dark:text-white/70">
                    {r.feature}
                  </th>
                  {plans.map((p, i) => (
                    <td
                      key={p.name}
                      className={cn(
                        "border-t border-neutral-100 px-4 py-3.5 text-center dark:border-white/[0.06]",
                        i === uitgelicht && "bg-neutral-50 dark:bg-white/[0.04]",
                        i === uitgelicht && ri === g.rows.length - 1 && g === features[features.length - 1] && "rounded-b-3xl",
                      )}
                    >
                      <Waarde v={r.values[i] ?? false} />
                    </td>
                  ))}
                </tr>
              ))}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
