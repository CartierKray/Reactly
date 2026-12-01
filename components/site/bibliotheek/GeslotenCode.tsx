"use client";

/**
 * components/site/bibliotheek/GeslotenCode.tsx
 *
 * In plaats van de code van een All Access-component: een wazig, nep
 * codeblok (geen echte code) met daarover een glazen paneel met het slot,
 * de prijs en de weg naar het abonnement of het inloggen.
 */

import Link from "next/link";
import { Loader2, Lock } from "lucide-react";

import { AllAccessLockup } from "@/components/site/AllAccess";
import { PER_MAAND, bedrag } from "@/lib/all-access/aanbod";
import { cn } from "@/lib/utils";

import type { CodeStatus } from "./CodeToegang";

const BREEDTES = [46, 62, 38, 74, 55, 82, 30, 66, 50, 88, 42, 70, 58, 35, 77, 48];
const KLEUREN = ["#ffc799", "#99ffe4", "#a0a0a0", "#ffffff"];

export function GeslotenCode({ pad, status, regels = 14, className }: { pad: string; status: CodeStatus; regels?: number; className?: string }) {
  const laden = status === "laden";
  const verlopen = status === "verlopen";

  return (
    <div className={cn("code-blok relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0d0f] shadow-[0_24px_60px_-34px_rgb(0_0_0/0.7)]", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.025] px-4 py-2.5">
        <span className="flex min-w-0 items-center gap-2 font-mono text-[11.5px] text-white/55">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">{pad}</span>
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">All Access</span>
      </div>
      <div className="relative min-h-[15rem] px-5 py-5">
        <div aria-hidden className="space-y-2.5 opacity-70 blur-[3px]">
          {BREEDTES.slice(0, regels).map((b, i) => (
            <div key={i} className="flex items-center gap-4">
              <span className="w-5 text-right font-mono text-[11px] text-white/20">{i + 1}</span>
              <span className="h-2.5 rounded-full" style={{ width: `${b}%`, background: KLEUREN[i % KLEUREN.length], opacity: 0.35 + (i % 3) * 0.15 }} />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(70%_80%_at_50%_50%,rgb(13_13_15/0.35),rgb(13_13_15/0.92))] p-4">
          <div className="deep relative w-full max-w-[22rem] overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#17171b,#0c0c0e)] p-5 text-center text-white shadow-[0_30px_70px_-30px_rgb(0_0_0/0.9)]">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <AllAccessLockup variant="inline" className="text-[0.95rem]" />
            {laden ? (
              <p className="mt-4 inline-flex items-center gap-2 text-[13px] text-white/75">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                Je pas wordt gecontroleerd…
              </p>
            ) : (
              <>
                <p className="mt-4 text-[14px] font-semibold">{verlopen ? "Je pas is verlopen" : "Deze code hoort bij All Access"}</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-white/60">
                  {verlopen
                    ? "Loopt je abonnement nog? Log opnieuw in om de code te zien."
                    : `Eén abonnement voor alle componenten, vanaf ${bedrag(PER_MAAND.jaar)} per maand.`}
                </p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {!verlopen && (
                    <Link href="/componenten#all-access" className="btn btn-primary btn-sm">
                      Word lid
                    </Link>
                  )}
                  <Link href="/componenten/all-access#inloggen" className="btn btn-glass btn-sm">
                    Log in
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
