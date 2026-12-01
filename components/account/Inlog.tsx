/**
 * components/account/Inlog.tsx  (Server Component)
 *
 * Het inlogscherm van het ledendashboard: inloggen met een link per mail
 * (zonder wachtwoord), of lid worden. Beheerders loggen in via het dashboard.
 */

import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowRight, Check } from "lucide-react";

import { AllAccessLockup } from "@/components/site/AllAccess";
import { InlogFormulier } from "@/components/site/bibliotheek/Account";

const FOUTEN: Record<string, string> = {
  link: "Deze inloglink is verlopen of al gebruikt. Vraag hieronder een nieuwe aan.",
  abonnement: "We vonden geen lopend abonnement bij deze link. Word lid of neem contact met ons op.",
  verlopen: "Je pas is verlopen. Loopt je abonnement nog? Log opnieuw in.",
};

export default function AccountInlog({ fout }: { fout?: string }) {
  const melding = fout ? FOUTEN[fout] : undefined;
  return (
    <div className="deep noise relative isolate grid min-h-[100dvh] place-items-center overflow-hidden bg-page px-4 py-16 text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 -top-40 h-[520px] w-[520px] bg-[radial-gradient(closest-side,var(--deep-glow-a),transparent)]" />
        <div className="absolute -bottom-48 right-[6%] h-[520px] w-[620px] bg-[radial-gradient(closest-side,var(--deep-glow-b),transparent)]" />
        <div className="bg-grid mask-radial absolute inset-0 opacity-[0.12]" />
      </div>

      <div className="w-full max-w-[460px]">
        <Link href="/componenten" className="mb-8 inline-flex items-center gap-2 text-[12px] font-medium text-white/55 transition-colors hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
          Terug naar de bibliotheek
        </Link>
        <div className="relative rounded-[1.8rem] border border-white/12 bg-[linear-gradient(180deg,rgb(255_255_255/0.07),rgb(255_255_255/0.025))] p-7 shadow-[0_40px_100px_-40px_rgb(0_0_0/0.9),inset_0_1px_0_rgb(255_255_255/0.1)] sm:p-9">
          <div aria-hidden className="pass-rand absolute -inset-px rounded-[calc(1.8rem+1px)] opacity-50" />
          <AllAccessLockup className="items-start text-[1.5rem]" />
          <h1 className="mt-7 text-[1.6rem] font-semibold leading-tight tracking-[-0.02em]">Log in op je dashboard</h1>
          <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">
            Vul het e-mailadres van je abonnement in. Je krijgt een inloglink die een kwartier geldig is: geen wachtwoord nodig.
          </p>

          {melding && (
            <p role="alert" className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-300/25 bg-amber-400/10 p-3 text-[12.5px] leading-relaxed text-amber-100">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              {melding}
            </p>
          )}

          <div className="mt-6 [&_input]:border-white/15 [&_input]:bg-white/[0.06] [&_input]:text-white [&_input]:placeholder:text-white/35">
            <InlogFormulier className="sm:grid-cols-1" />
          </div>

          <ul className="mt-6 grid gap-2 text-[12.5px] text-white/60">
            {["Je componenten, favorieten en berichten op één plek", "Opzeggen, verlengen of overstappen wanneer je wilt", "Direct contact met het Reactly-team"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" strokeWidth={3} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-[12.5px] text-white/55 sm:flex-row">
          <Link href="/componenten#all-access" className="group inline-flex items-center gap-1.5 font-medium text-white/80 transition-colors hover:text-white">
            Nog geen lid? Bekijk All Access
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
          </Link>
          <Link href="/dashboard/login" className="transition-colors hover:text-white">
            Beheerder? Log in via het dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
