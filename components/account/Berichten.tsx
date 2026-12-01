"use client";

/**
 * components/account/Berichten.tsx
 *
 * De draad met Reactly: berichten als ballonnen (jij rechts, Reactly links;
 * voor een beheerder andersom), een invoerveld met soort (vraag of
 * componentverzoek) en snelle onderwerpen. Leest de draad bij openen als
 * gelezen en ververst elke halve minuut zolang het tabblad zichtbaar is.
 */

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, MessageCircleQuestion, Send, Sparkles, Wand2 } from "lucide-react";

import type { Bericht, BerichtSoort } from "@/lib/account/opslag";
import { tijdstip } from "@/lib/account/format";
import { cn } from "@/lib/utils";

const LABEL: Partial<Record<BerichtSoort, string>> = {
  verzoek: "Componentverzoek",
  opzegging: "Opzegging",
  upgrade: "Overstap",
};

const SNEL = [
  { soort: "bericht" as const, tekst: "Ik heb een vraag over het installeren van een component." },
  { soort: "verzoek" as const, tekst: "Ik zoek een component dat er nog niet is: " },
  { soort: "bericht" as const, tekst: "Ik wil graag een website of maatwerk laten bouwen door Reactly." },
];

export default function Berichten({ start, klant, beheerder, naam }: { start: Bericht[]; klant?: string | null; beheerder: boolean; naam?: string | null }) {
  const router = useRouter();
  const [berichten, setBerichten] = React.useState<Bericht[]>(start);
  const [tekst, setTekst] = React.useState("");
  const [soort, setSoort] = React.useState<BerichtSoort>("bericht");
  const [bezig, setBezig] = React.useState(false);
  const [fout, setFout] = React.useState<string | null>(null);
  const einde = React.useRef<HTMLDivElement>(null);
  const veld = React.useRef<HTMLTextAreaElement>(null);
  const ik = beheerder ? "reactly" : "lid";
  const query = klant ? `?lid=${encodeURIComponent(klant)}` : "";

  // Gelezen markeren (en de teller in de zijbalk bijwerken).
  React.useEffect(() => {
    fetch("/api/account/berichten", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ klant }) })
      .then(() => router.refresh())
      .catch(() => undefined);
  }, [klant, router]);

  // Verversen zolang het tabblad zichtbaar is.
  React.useEffect(() => {
    const ververs = async () => {
      if (document.visibilityState !== "visible") return;
      const r = await fetch(`/api/account/berichten${query}`, { cache: "no-store" }).catch(() => null);
      const d = r?.ok ? await r.json().catch(() => null) : null;
      if (Array.isArray(d?.berichten)) setBerichten(d.berichten);
    };
    const id = window.setInterval(ververs, 30_000);
    return () => window.clearInterval(id);
  }, [query]);

  React.useEffect(() => {
    einde.current?.scrollIntoView({ block: "end" });
  }, [berichten.length]);

  const verstuur = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (tekst.trim().length < 2 || bezig) return;
    setBezig(true);
    setFout(null);
    try {
      const r = await fetch("/api/account/berichten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tekst, soort, klant }),
      });
      const d = await r.json().catch(() => null);
      if (!r.ok) throw new Error(d?.message ?? "Versturen lukte niet.");
      if (Array.isArray(d?.berichten)) setBerichten(d.berichten);
      setTekst("");
      setSoort("bericht");
    } catch (err) {
      setFout(err instanceof Error ? err.message : "Versturen lukte niet.");
    }
    setBezig(false);
  };

  return (
    <div className="flex min-h-[560px] flex-col overflow-hidden rounded-[1.6rem] border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="relative grid h-10 w-10 place-items-center rounded-full bg-ink text-[13px] font-bold italic text-page">
            R
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface bg-emerald-500" />
          </span>
          <div>
            <p className="text-[13.5px] font-semibold text-ink">{beheerder ? (naam ?? "Lid") : "Team Reactly"}</p>
            <p className="text-[11.5px] text-ink-muted">{beheerder ? "Je antwoordt als Reactly; het lid krijgt een mail" : "Reageert meestal binnen een werkdag"}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto px-4 py-6 sm:px-6" style={{ maxHeight: "min(62vh, 640px)" }}>
        {berichten.length === 0 ? (
          <div className="mx-auto max-w-md py-10 text-center">
            <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-line bg-surface-sunken text-ink">
              <MessageCircleQuestion className="h-5 w-5" aria-hidden />
            </span>
            <p className="mt-4 text-[14px] font-semibold text-ink">{beheerder ? "Nog geen berichten van dit lid" : "Stel je vraag aan het team"}</p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-muted">
              {beheerder ? "Stuur een eerste bericht: het lid krijgt een mail met een link naar deze draad." : "Over installeren, een component dat je mist of maatwerk: je krijgt antwoord hier en per mail."}
            </p>
            {!beheerder && (
              <div className="mt-5 flex flex-col gap-2">
                {SNEL.map((s) => (
                  <button
                    key={s.tekst}
                    type="button"
                    onClick={() => {
                      setTekst(s.tekst);
                      setSoort(s.soort);
                      veld.current?.focus();
                    }}
                    className="rounded-xl border border-line px-3.5 py-2.5 text-left text-[12.5px] text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
                  >
                    {s.tekst}
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          berichten.map((b, i) => {
            const vanMij = b.van === ik;
            return (
              <div key={`${b.t}-${i}`} className={cn("flex", vanMij ? "justify-end" : "justify-start")}>
                <div className={cn("max-w-[82%] sm:max-w-[70%]")}>
                  {b.soort && LABEL[b.soort] && (
                    <p className={cn("mb-1 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-subtle", vanMij && "justify-end")}>
                      {b.soort === "verzoek" ? <Wand2 className="h-3 w-3" aria-hidden /> : <Sparkles className="h-3 w-3" aria-hidden />}
                      {LABEL[b.soort]}
                    </p>
                  )}
                  <div
                    className={cn(
                      "whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-[13px] leading-relaxed",
                      vanMij ? "rounded-br-md bg-ink text-page" : "rounded-bl-md border border-line bg-surface-sunken text-ink",
                    )}
                  >
                    {b.tekst}
                  </div>
                  <p className={cn("mt-1 text-[10.5px] text-ink-subtle", vanMij && "text-right")}>
                    {b.van === "reactly" ? "Reactly" : beheerder ? (naam ?? "Lid") : "Jij"} · {tijdstip(b.t)}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={einde} />
      </div>

      <form onSubmit={verstuur} className="border-t border-line p-3 sm:p-4">
        <div className={cn("mb-2 flex gap-1.5", beheerder && "hidden")}>
          {(["bericht", "verzoek"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSoort(s)}
              aria-pressed={soort === s}
              className={cn(
                "rounded-full border px-3 py-1 text-[11px] font-medium transition-colors",
                soort === s ? "border-ink bg-ink text-page" : "border-line text-ink-muted hover:text-ink",
              )}
            >
              {s === "bericht" ? "Bericht" : "Componentverzoek"}
            </button>
          ))}
        </div>
        <div className="flex items-end gap-2">
          <label className="flex-1">
            <span className="sr-only">Je bericht</span>
            <textarea
              ref={veld}
              rows={2}
              maxLength={1500}
              value={tekst}
              onChange={(e) => setTekst(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) verstuur();
              }}
              placeholder={beheerder ? "Antwoord als Reactly…" : "Typ je bericht…"}
              className="max-h-48 min-h-[52px] w-full resize-y rounded-xl border border-line bg-page px-3.5 py-3 text-[13px] text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink-subtle focus:border-line-strong focus:shadow-[0_0_0_4px_rgb(var(--glow-rgb)/0.12)]"
            />
          </label>
          <button type="submit" disabled={bezig || tekst.trim().length < 2} className="btn btn-primary h-[52px] shrink-0 px-4 disabled:opacity-60" aria-label="Verstuur">
            {bezig ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
            <span className="hidden sm:inline">Verstuur</span>
          </button>
        </div>
        <p className="mt-2 flex items-center justify-between text-[10.5px] text-ink-subtle">
          <span>{fout ? <span className="text-red-600 dark:text-red-400">{fout}</span> : "Ctrl/⌘ + Enter om te versturen"}</span>
          <span className="tabular-nums">{tekst.length}/1500</span>
        </p>
      </form>
    </div>
  );
}
