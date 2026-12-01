import type { Metadata } from "next";

import BeheerBalk from "@/components/account/BeheerBalk";
import Componentenlijst, { ComponentVerzoek } from "@/components/account/Componentenlijst";
import AccountInlog from "@/components/account/Inlog";
import { slim } from "@/components/account/Onderdelen";
import { gegevensVan, huidigeSessie } from "@/lib/account/cache";
import { doelKlant } from "@/lib/account/sessie";
import { BIBLIOTHEEK_CIJFERS, ONDERDELEN } from "@/lib/bibliotheek";

export const metadata: Metadata = { title: "Componenten" };

export default async function AccountComponenten({ searchParams }: { searchParams: { lid?: string } }) {
  const sessie = await huidigeSessie();
  if (!sessie) return <AccountInlog />;
  const klant = doelKlant(sessie, searchParams.lid);
  const lid = klant ? await gegevensVan(klant) : null;

  return (
    <div className="mx-auto max-w-[1180px]">
      {sessie.beheerder && <BeheerBalk email={lid?.email} klant={klant} />}
      <header className="enter">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Componenten</p>
        <h1 className="mt-2 text-[1.9rem] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[2.3rem]">Je bibliotheek</h1>
        <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">
          Alle {BIBLIOTHEEK_CIJFERS.componenten} componenten met broncode. Geef je favorieten een ster: ze staan in je account en komen op elk apparaat terug.
        </p>
      </header>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1fr_300px]">
        <Componentenlijst onderdelen={ONDERDELEN.map(slim)} favorieten={lid?.opslag.favorieten ?? []} klant={sessie.beheerder ? klant : null} opAccount={Boolean(lid)} />
        <aside className="space-y-4 xl:sticky xl:top-24 xl:self-start">
          <ComponentVerzoek klant={sessie.beheerder ? klant : null} />
          <div className="rounded-[1.4rem] border border-line bg-surface p-5 text-[12.5px] leading-relaxed text-ink-muted">
            <p className="text-[13.5px] font-semibold text-ink">Zo gebruik je ze</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-4">
              <li>Open een component en bekijk het live.</li>
              <li>Kopieer de code bij Installatie (met CSS als die er is).</li>
              <li>Plak in je project: React, Next.js en Tailwind CSS v4.</li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
