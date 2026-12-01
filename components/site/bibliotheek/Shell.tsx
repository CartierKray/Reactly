import * as React from "react";

import { RechterRail } from "./RechterRail";
import { MobielMenu, Zijbalk } from "./Zijbalk";

/**
 * components/site/bibliotheek/Shell.tsx
 *
 * De opbouw van de bibliotheek, zoals een documentatiesite: links de
 * navigatie, in het midden de inhoud, rechts (vanaf desktop) All Access.
 * Op telefoon en tablet opent een knop bovenaan de navigatie als lade.
 */
export function BibliotheekShell({ huidig, children }: { huidig?: string; children: React.ReactNode }) {
  return (
    <div className="relative pt-[var(--nav-h)]">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden">
        <div className="absolute left-1/2 top-[-260px] h-[620px] w-[min(1200px,140vw)] -translate-x-1/2 bg-[radial-gradient(closest-side,rgb(var(--glow-rgb)/0.13),transparent)]" />
      </div>
      <div className="mx-auto grid w-full max-w-[1520px] lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[264px_minmax(0,1fr)_288px]">
        <Zijbalk />
        <div className="min-w-0 px-5 pb-24 pt-6 sm:px-8 lg:px-10 lg:pt-10">
          <MobielMenu huidig={huidig} />
          {children}
        </div>
        <RechterRail />
      </div>
    </div>
  );
}
