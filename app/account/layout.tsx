import type { Metadata } from "next";

import AccountShell from "@/components/account/Shell";
import { gegevensVan, huidigeSessie } from "@/lib/account/cache";
import { ongelezen } from "@/lib/account/opslag";

/**
 * app/account/layout.tsx
 *
 * Het ledendashboard van Reactly All Access. Niet ingelogd: de pagina's tonen
 * zelf het inlogscherm (zonder zijbalk). Nooit in zoekmachines.
 */

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { default: "Mijn Reactly", template: "%s · Mijn Reactly" },
  robots: { index: false, follow: false, nocache: true },
};

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const sessie = await huidigeSessie();
  if (!sessie) return children;
  const lid = !sessie.beheerder && sessie.klant ? await gegevensVan(sessie.klant) : null;
  return (
    <AccountShell beheerder={sessie.beheerder} email={sessie.email ?? lid?.email ?? null} ongelezen={lid ? ongelezen(lid.opslag, "lid") : 0}>
      {children}
    </AccountShell>
  );
}
