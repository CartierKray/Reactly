"use client";

/**
 * components/site/bibliotheek/CodeBlok.tsx
 *
 * Een donker codeblok in de stijl van een editor: bestandsnaam, kopieerknop,
 * regelnummers en kleuren van Shiki (thema Vesper). Lange bestanden klappen
 * in tot je ze openklapt.
 */

import * as React from "react";
import { Check, Copy, FileCode2 } from "lucide-react";

import type { CodeBestand } from "@/lib/bibliotheek-bron";
import { cn } from "@/lib/utils";

export function KopieerKnop({ tekst, className, label = "Kopieer" }: { tekst: string; className?: string; label?: string }) {
  const [klaar, setKlaar] = React.useState(false);
  const timer = React.useRef(0);

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  const kopieer = async () => {
    try {
      await navigator.clipboard.writeText(tekst);
      setKlaar(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setKlaar(false), 1800);
    } catch {
      /* Klembord geweigerd: niets aan te doen. */
    }
  };

  return (
    <button
      type="button"
      onClick={kopieer}
      className={cn(
        "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg px-2 text-[11px] font-medium text-white/60 transition-colors hover:bg-white/10 hover:text-white",
        className,
      )}
    >
      {klaar ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden /> : <Copy className="h-3.5 w-3.5" aria-hidden />}
      <span>{klaar ? "Gekopieerd" : label}</span>
      <span role="status" className="sr-only">
        {klaar ? "Gekopieerd naar het klembord" : ""}
      </span>
    </button>
  );
}

export function CodeBlok({ bestand, inklapbaar = true, className }: { bestand: CodeBestand; inklapbaar?: boolean; className?: string }) {
  const [open, setOpen] = React.useState(false);
  const regels = bestand.code.trimEnd().split("\n").length;
  const dicht = inklapbaar && regels > 24 && !open;

  return (
    <div className={cn("code-blok relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d0d0f] shadow-[0_24px_60px_-34px_rgb(0_0_0/0.7)]", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-white/[0.025] py-1.5 pl-4 pr-2">
        <span className="flex min-w-0 items-center gap-2 font-mono text-[11.5px] text-white/55">
          <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">{bestand.pad}</span>
        </span>
        <KopieerKnop tekst={bestand.code} />
      </div>
      <div className={cn("relative", dicht && "max-h-[22rem] overflow-hidden")}>
        <div className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: bestand.html }} />
        {dicht && (
          <div className="absolute inset-x-0 bottom-0 flex h-28 items-end justify-center bg-gradient-to-t from-[#0d0d0f] via-[#0d0d0f]/85 to-transparent pb-4">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-[11.5px] font-medium text-white backdrop-blur transition-colors hover:bg-white/15"
            >
              Toon alle {regels} regels
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/** Eén regel code (een commando of import) met kopieerknop. */
export function CodeRegel({ code, children, className }: { code: string; children?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0d0d0f] py-2 pl-4 pr-2 shadow-[0_18px_40px_-30px_rgb(0_0_0/0.7)]", className)}>
      <code className="min-w-0 overflow-x-auto whitespace-nowrap py-1 font-mono text-[12.5px] text-white/85 [scrollbar-width:none]">{children ?? code}</code>
      <KopieerKnop tekst={code} />
    </div>
  );
}
