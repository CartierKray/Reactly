"use client";

/**
 * components/account/AbonnementActies.tsx
 *
 * De knoppen op de abonnementspagina, met een bevestiging ertussen:
 * opzeggen (met optionele reden), een opzegging intrekken en overstappen
 * naar jaarlijks. Na een wijziging ververst de pagina met de nieuwe stand.
 */

import * as React from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Crown, Loader2, PauseCircle, PlayCircle, X } from "lucide-react";

import { cn } from "@/lib/utils";

type Actie = "opzeggen" | "hervatten" | "naar-jaar";

function useActie(klant?: string | null) {
  const router = useRouter();
  const [bezig, setBezig] = React.useState<Actie | null>(null);
  const [uitkomst, setUitkomst] = React.useState<{ ok: boolean; tekst: string } | null>(null);

  const voerUit = async (actie: Actie, reden?: string) => {
    setBezig(actie);
    setUitkomst(null);
    try {
      const r = await fetch("/api/account/abonnement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actie, reden, klant }),
      });
      const d = await r.json().catch(() => null);
      setUitkomst({ ok: r.ok, tekst: d?.message ?? (r.ok ? "Gelukt." : "Dat lukte even niet.") });
      if (r.ok) router.refresh();
      return r.ok;
    } catch {
      setUitkomst({ ok: false, tekst: "Geen verbinding. Probeer het opnieuw." });
      return false;
    } finally {
      setBezig(null);
    }
  };
  return { bezig, uitkomst, voerUit };
}

function Uitkomst({ uitkomst }: { uitkomst: { ok: boolean; tekst: string } | null }) {
  if (!uitkomst) return null;
  return (
    <p
      role={uitkomst.ok ? "status" : "alert"}
      className={cn(
        "mt-3 flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-[12.5px]",
        uitkomst.ok ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "bg-red-500/10 text-red-700 dark:text-red-300",
      )}
    >
      {uitkomst.ok && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />}
      {uitkomst.tekst}
    </p>
  );
}

const REDENEN = ["Project afgerond", "Te duur", "Ik mis componenten", "Ik gebruik het te weinig", "Iets anders"];

export function OpzegKnop({ klant, tot }: { klant?: string | null; tot: string }) {
  const { bezig, uitkomst, voerUit } = useActie(klant);
  const [open, setOpen] = React.useState(false);
  const [reden, setReden] = React.useState<string | null>(null);
  const [toelichting, setToelichting] = React.useState("");

  if (!open) {
    return (
      <div>
        <button type="button" onClick={() => setOpen(true)} className="inline-flex items-center gap-2 text-[12.5px] font-medium text-ink-muted transition-colors hover:text-red-600 dark:hover:text-red-400">
          <PauseCircle className="h-4 w-4" aria-hidden />
          Abonnement opzeggen
        </button>
        <Uitkomst uitkomst={uitkomst} />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-red-500/25 bg-red-500/[0.05] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[13.5px] font-semibold text-ink">Weet je het zeker?</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">
            Je houdt toegang tot {tot}. Daarna sluit de code van de All Access-componenten. Je kunt tot die datum altijd terugdraaien.
          </p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="Sluiten" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-ink-muted hover:bg-surface-sunken hover:text-ink">
          <X className="h-4 w-4" aria-hidden />
        </button>
      </div>
      <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-subtle">Waarom stop je? (optioneel)</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {REDENEN.map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setReden(reden === r ? null : r)}
            aria-pressed={reden === r}
            className={cn("rounded-full border px-3 py-1 text-[11.5px] transition-colors", reden === r ? "border-ink bg-ink text-page" : "border-line text-ink-muted hover:text-ink")}
          >
            {r}
          </button>
        ))}
      </div>
      <textarea
        rows={2}
        maxLength={600}
        value={toelichting}
        onChange={(e) => setToelichting(e.target.value)}
        placeholder="Wat kunnen we beter doen?"
        className="mt-3 w-full resize-none rounded-xl border border-line bg-page px-3.5 py-2.5 text-[12.5px] text-ink outline-none placeholder:text-ink-subtle focus:border-line-strong"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          disabled={bezig !== null}
          onClick={async () => {
            const ok = await voerUit("opzeggen", [reden, toelichting.trim()].filter(Boolean).join(": "));
            if (ok) setOpen(false);
          }}
          className="inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
        >
          {bezig === "opzeggen" && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
          Ja, zeg op
        </button>
        <button type="button" onClick={() => setOpen(false)} className="btn btn-outline btn-sm">
          Toch niet
        </button>
      </div>
      <Uitkomst uitkomst={uitkomst} />
    </div>
  );
}

export function HervatKnop({ klant }: { klant?: string | null }) {
  const { bezig, uitkomst, voerUit } = useActie(klant);
  return (
    <div>
      <button type="button" disabled={bezig !== null} onClick={() => voerUit("hervatten")} className="btn btn-primary group disabled:opacity-70">
        {bezig ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <PlayCircle className="h-4 w-4" aria-hidden />}
        Opzegging intrekken
      </button>
      <Uitkomst uitkomst={uitkomst} />
    </div>
  );
}

export function NaarJaarKnop({ klant, prijs, besparing }: { klant?: string | null; prijs: string; besparing: number }) {
  const { bezig, uitkomst, voerUit } = useActie(klant);
  const [zeker, setZeker] = React.useState(false);
  return (
    <div>
      {zeker ? (
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" disabled={bezig !== null} onClick={() => voerUit("naar-jaar")} className="btn btn-primary disabled:opacity-70">
            {bezig ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Crown className="h-4 w-4" aria-hidden />}
            Bevestig: {prijs} per jaar
          </button>
          <button type="button" onClick={() => setZeker(false)} className="btn btn-outline btn-sm">
            Annuleer
          </button>
        </div>
      ) : (
        <button type="button" onClick={() => setZeker(true)} className="btn btn-primary group">
          <Crown className="h-4 w-4" aria-hidden />
          Stap over en bespaar {besparing}%
        </button>
      )}
      {zeker && !uitkomst && <p className="mt-2 text-[11.5px] text-ink-muted">Je betaalt nu het jaarbedrag, verminderd met wat je nog tegoed hebt van deze maand.</p>}
      <Uitkomst uitkomst={uitkomst} />
    </div>
  );
}
