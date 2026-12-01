"use client";

/**
 * components/site/bibliotheek/Account.tsx
 *
 * De knoppen en het formulier op de All Access-pagina: inloggen met een
 * link per mail, het Stripe-klantportaal openen (opzeggen, betaalmethode,
 * facturen) en de pas van dit apparaat halen.
 */

import * as React from "react";
import { ArrowRight, CreditCard, Loader2, LogOut, MailCheck } from "lucide-react";

import { cn } from "@/lib/utils";

export function InlogFormulier({ className }: { className?: string }) {
  const [email, setEmail] = React.useState("");
  const [staat, setStaat] = React.useState<"rust" | "bezig" | "verstuurd" | "fout">("rust");
  const [melding, setMelding] = React.useState("");

  const verstuur = async (e: React.FormEvent) => {
    e.preventDefault();
    setStaat("bezig");
    try {
      const r = await fetch("/api/all-access/inloggen", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const d = await r.json().catch(() => null);
      setMelding(d?.message ?? (r.ok ? "Check je mail." : "Dat lukte even niet."));
      setStaat(r.ok ? "verstuurd" : "fout");
    } catch {
      setMelding("Geen verbinding. Probeer het opnieuw.");
      setStaat("fout");
    }
  };

  if (staat === "verstuurd") {
    return (
      <div className={cn("flex items-start gap-3 rounded-2xl border border-line bg-surface-sunken p-4", className)} role="status">
        <MailCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
        <div>
          <p className="text-[13.5px] font-semibold text-ink">Kijk in je mail</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-ink-muted">{melding}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={verstuur} className={cn("grid gap-3 sm:grid-cols-[1fr_auto]", className)} noValidate={false}>
      <label className="block">
        <span className="sr-only">E-mailadres van je abonnement</span>
        <input
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="jij@bedrijf.nl"
          className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-[13.5px] text-ink outline-none transition-[border-color,box-shadow] duration-300 placeholder:text-ink-subtle focus:border-line-strong focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.12)]"
        />
      </label>
      <button type="submit" disabled={staat === "bezig"} className="btn btn-primary group disabled:opacity-70">
        {staat === "bezig" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : null}
        Stuur inloglink
        {staat !== "bezig" && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />}
      </button>
      {staat === "fout" && (
        <p role="alert" className="text-[12px] text-red-600 sm:col-span-2 dark:text-red-400">
          {melding}
        </p>
      )}
    </form>
  );
}

export function PortaalKnop({ className }: { className?: string }) {
  const [bezig, setBezig] = React.useState(false);
  const [fout, setFout] = React.useState<string | null>(null);

  const open = async () => {
    setBezig(true);
    setFout(null);
    try {
      const r = await fetch("/api/all-access/portaal", { method: "POST" });
      const d = await r.json().catch(() => null);
      if (r.ok && d?.url) {
        window.location.assign(d.url);
        return;
      }
      setFout(d?.message ?? "Het klantportaal opende even niet.");
    } catch {
      setFout("Geen verbinding. Probeer het opnieuw.");
    }
    setBezig(false);
  };

  return (
    <div className={className}>
      <button type="button" onClick={open} disabled={bezig} className="btn btn-glass disabled:opacity-70">
        {bezig ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <CreditCard className="h-4 w-4" aria-hidden />}
        Abonnement en facturen
      </button>
      {fout && (
        <p role="alert" className="mt-2 text-[12px] text-amber-200/90">
          {fout}
        </p>
      )}
    </div>
  );
}

export function UitlogKnop({ className }: { className?: string }) {
  const [bezig, setBezig] = React.useState(false);
  const uit = async () => {
    setBezig(true);
    await fetch("/api/all-access/uitloggen", { method: "POST" }).catch(() => undefined);
    window.location.assign("/componenten/all-access");
  };
  return (
    <button
      type="button"
      onClick={uit}
      disabled={bezig}
      className={cn("inline-flex items-center gap-2 text-[12px] font-medium text-white/55 transition-colors hover:text-white disabled:opacity-60", className)}
    >
      <LogOut className="h-3.5 w-3.5" aria-hidden />
      Uitloggen op dit apparaat
    </button>
  );
}
