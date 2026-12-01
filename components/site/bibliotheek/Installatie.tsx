"use client";

/**
 * components/site/bibliotheek/Installatie.tsx
 *
 * De installatie van een component, stap voor stap, met een lijn die de
 * stappen verbindt: pakketten (npm, pnpm, yarn of bun; de keuze wordt
 * onthouden), de cn-helper, de CSS, de component zelf en het gebruik. CSS
 * en component van All Access alleen met een pas.
 */

import * as React from "react";

import { cn } from "@/lib/utils";

import { CodeBlok, CodeRegel } from "./CodeBlok";
import { useCode } from "./CodeToegang";
import { GeslotenCode } from "./GeslotenCode";

const BEHEERDERS = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" } as const;
type Beheerder = keyof typeof BEHEERDERS;
const OPSLAG = "reactly-pakketbeheerder";

function useBeheerder(): [Beheerder, (b: Beheerder) => void] {
  const [b, setB] = React.useState<Beheerder>("npm");
  React.useEffect(() => {
    try {
      const opgeslagen = window.localStorage.getItem(OPSLAG);
      if (opgeslagen && opgeslagen in BEHEERDERS) setB(opgeslagen as Beheerder);
    } catch {
      /* Geen opslag: dan gewoon npm. */
    }
  }, []);
  const kies = (nieuw: Beheerder) => {
    setB(nieuw);
    try {
      window.localStorage.setItem(OPSLAG, nieuw);
    } catch {
      /* idem */
    }
  };
  return [b, kies];
}

function Stap({ n, titel, uitleg, children }: { n: number; titel: string; uitleg?: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="relative pl-12">
      <span
        aria-hidden
        className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-line-strong bg-surface text-[12px] font-semibold text-ink shadow-card"
      >
        {n}
      </span>
      <h3 className="pt-1 text-[15px] font-semibold tracking-[-0.01em] text-ink">{titel}</h3>
      {uitleg && <p className="mt-1 text-[13px] leading-relaxed text-ink-muted">{uitleg}</p>}
      <div className="mt-4">{children}</div>
    </li>
  );
}

export function Installatie({
  slug,
  bestand,
  heeftCss,
  exports,
  demoPakketten,
}: {
  slug: string;
  bestand: string;
  heeftCss: boolean;
  exports: string[];
  demoPakketten?: string[];
}) {
  const { status, code, utils } = useCode();
  const [beheerder, setBeheerder] = useBeheerder();
  const pakketten = "clsx tailwind-merge";
  const commando = `${BEHEERDERS[beheerder]} ${pakketten}`;
  const importRegel = `import { ${exports.join(", ")} } from "@/components/ui/${bestand.replace(/\.tsx$/, "")}";`;
  let n = 0;

  return (
    <ol className="relative space-y-12 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-gradient-to-b before:from-line-strong before:via-line before:to-transparent">
      <Stap n={++n} titel="Installeer de pakketten" uitleg="De component zelf heeft alleen clsx en tailwind-merge nodig, voor de cn-helper.">
        <div role="radiogroup" aria-label="Pakketbeheerder" className="mb-2.5 inline-flex rounded-xl border border-line bg-surface-sunken p-1">
          {(Object.keys(BEHEERDERS) as Beheerder[]).map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={beheerder === b}
              onClick={() => setBeheerder(b)}
              className={cn(
                "rounded-lg px-3 py-1 font-mono text-[11.5px] font-medium transition-all duration-300",
                beheerder === b ? "bg-surface text-ink shadow-card" : "text-ink-muted hover:text-ink",
              )}
            >
              {b}
            </button>
          ))}
        </div>
        <CodeRegel code={commando}>
          <span className="text-[#ffc799]">{BEHEERDERS[beheerder].split(" ")[0]}</span> {BEHEERDERS[beheerder].split(" ").slice(1).join(" ")}{" "}
          <span className="text-[#99ffe4]">{pakketten}</span>
        </CodeRegel>
        {demoPakketten && demoPakketten.length > 0 && (
          <p className="mt-2.5 text-[12px] text-ink-subtle">
            Voor de iconen in het voorbeeld ook: <code className="font-mono text-ink-muted">{demoPakketten.join(", ")}</code>
          </p>
        )}
      </Stap>

      <Stap n={++n} titel="Voeg de cn-helper toe" uitleg="Sla op als lib/utils.ts. Gebruik je shadcn/ui, dan heb je hem al.">
        <CodeBlok bestand={utils} inklapbaar={false} />
      </Stap>

      {heeftCss && (
        <Stap
          n={++n}
          titel="Voeg de animatie toe aan je CSS"
          uitleg={
            <>
              Plak dit in je <code className="font-mono text-[12px]">globals.css</code>, onder <code className="font-mono text-[12px]">@import &quot;tailwindcss&quot;</code> (Tailwind CSS v4).
            </>
          }
        >
          {status === "open" && code?.css ? <CodeBlok bestand={code.css} inklapbaar={false} /> : <GeslotenCode pad="app/globals.css" status={status} regels={7} />}
        </Stap>
      )}

      <Stap n={++n} titel="Kopieer de component" uitleg={`Sla op als components/ui/${bestand}.`}>
        {status === "open" && code ? <CodeBlok bestand={code.component} /> : <GeslotenCode pad={`components/ui/${bestand}`} status={status} />}
      </Stap>

      <Stap n={++n} titel="Gebruik hem" uitleg="Importeer de component en bouw verder. Een compleet voorbeeld staat bovenaan onder Code.">
        <CodeRegel code={importRegel}>
          <span className="text-[#a0a0a0]">import</span> <span className="text-white">{`{ ${exports.join(", ")} }`}</span>{" "}
          <span className="text-[#a0a0a0]">from</span> <span className="text-[#99ffe4]">{`"@/components/ui/${bestand.replace(/\.tsx$/, "")}"`}</span>;
        </CodeRegel>
      </Stap>
      <span className="sr-only">Component: {slug}</span>
    </ol>
  );
}
