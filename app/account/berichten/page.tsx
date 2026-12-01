import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MessagesSquare } from "lucide-react";

import BeheerBalk from "@/components/account/BeheerBalk";
import Berichten from "@/components/account/Berichten";
import AccountInlog from "@/components/account/Inlog";
import { gegevensVan, huidigeSessie } from "@/lib/account/cache";
import { doelKlant } from "@/lib/account/sessie";

export const metadata: Metadata = { title: "Berichten" };

export default async function AccountBerichten({ searchParams }: { searchParams: { lid?: string } }) {
  const sessie = await huidigeSessie();
  if (!sessie) return <AccountInlog />;
  const klant = doelKlant(sessie, searchParams.lid);
  const lid = klant ? await gegevensVan(klant) : null;

  return (
    <div className="mx-auto max-w-[1180px]">
      {sessie.beheerder && <BeheerBalk email={lid?.email} klant={klant} />}
      <header className="enter">
        <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-ink-subtle">Berichten</p>
        <h1 className="mt-2 text-[1.9rem] font-semibold leading-tight tracking-[-0.025em] text-ink md:text-[2.3rem]">
          {sessie.beheerder ? "Gesprek met het lid" : "Contact met Reactly"}
        </h1>
        <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-ink-muted">
          {sessie.beheerder
            ? "Antwoorden komen in de draad van het lid en gaan ook per mail naar het lid."
            : "Vragen, ideeën of een component dat je mist: je praat direct met het team dat de bibliotheek bouwt."}
        </p>
      </header>

      {!lid ? (
        <div className="mt-8 rounded-2xl border border-dashed border-line p-6 text-[13px] text-ink-muted">
          {sessie.beheerder ? (
            <>
              Kies eerst een lid in{" "}
              <Link href="/dashboard/leden" className="font-medium text-ink underline underline-offset-2">
                alle leden
              </Link>{" "}
              om de berichten te zien.
            </>
          ) : (
            "Berichten staan nog niet aan voor je account. Mail ons gerust op info@reactly.nl."
          )}
        </div>
      ) : (
        <div className={`mt-8 grid gap-6 ${sessie.beheerder ? "" : "lg:grid-cols-[1fr_280px]"}`}>
          <Berichten start={lid.opslag.berichten} klant={sessie.beheerder ? klant : null} beheerder={sessie.beheerder} naam={lid.email ?? lid.naam} />
          <aside className={sessie.beheerder ? "hidden" : "space-y-3 text-[12.5px] leading-relaxed text-ink-muted"}>
            {[
              { icon: Clock, titel: "Binnen een werkdag", tekst: "Op werkdagen reageren we meestal dezelfde dag." },
              { icon: Mail, titel: "Ook per mail", tekst: "Je krijgt een mail zodra er een antwoord klaarstaat." },
              { icon: MessagesSquare, titel: "Alles op één plek", tekst: "Je hele gesprek blijft hier bewaard, op elk apparaat." },
            ].map(({ icon: Icon, titel, tekst }) => (
              <div key={titel} className="flex gap-3 rounded-2xl border border-line bg-surface p-4">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-ink" aria-hidden />
                <span>
                  <span className="block text-[13px] font-semibold text-ink">{titel}</span>
                  {tekst}
                </span>
              </div>
            ))}
          </aside>
        </div>
      )}
    </div>
  );
}
