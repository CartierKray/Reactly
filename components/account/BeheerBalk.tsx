/**
 * components/account/BeheerBalk.tsx  (Server Component)
 *
 * Boven elke pagina van /account als een beheerder kijkt: wiens account dit
 * is, en de weg naar alle leden om te wisselen.
 */

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function BeheerBalk({ email, klant }: { email?: string | null; klant?: string | null }) {
  return (
    <div className="mb-7 flex flex-col gap-3 rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] px-4 py-3 text-[12.5px] sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-center gap-2.5 text-ink">
        <ShieldCheck className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden />
        {klant ? (
          <span>
            Beheerdersweergave: je bekijkt het account van <strong className="font-semibold">{email ?? klant}</strong>
          </span>
        ) : (
          <span>Beheerdersweergave: kies een lid om zijn account, berichten en abonnement te zien.</span>
        )}
      </p>
      <Link href="/dashboard/leden" className="group inline-flex shrink-0 items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink">
        Alle leden
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
      </Link>
    </div>
  );
}
