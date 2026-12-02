"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Code Block
 *
 * Een codeblok met bestandsnaam, regelnummers, gemarkeerde regels en een
 * kopieerknop die even een vinkje toont. Met een lichte kleuring voor
 * JavaScript, TypeScript en JSX, zonder extra pakketten.
 */

export interface CodeBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  code: string;
  filename?: string;
  language?: string;
  /** Regelnummers (vanaf 1) die oplichten. */
  highlight?: number[];
  lineNumbers?: boolean;
}

const REGELS: [RegExp, string][] = [
  [/^\/\/.*/, "text-neutral-500"],
  [/^(["'`])(?:\\.|(?!\1)[^\\])*\1/, "text-emerald-300"],
  [/^(?:import|from|export|default|const|let|var|function|return|if|else|await|async|new|type|interface|extends|as)\b/, "text-violet-300"],
  [/^(?:true|false|null|undefined)\b/, "text-orange-300"],
  [/^\d[\d._]*/, "text-orange-300"],
  [/^<\/?[A-Za-z][\w.]*/, "text-sky-300"],
  [/^[A-Za-z_$][\w$]*(?=\s*\()/, "text-sky-300"],
  [/^[A-Z][\w$]*/, "text-amber-200"],
  [/^[A-Za-z_$][\w$]*/, ""],
];

function kleur(regel: string) {
  const uit: React.ReactNode[] = [];
  let rest = regel;
  let plat = "";
  let k = 0;
  while (rest) {
    let raak = false;
    for (const [re, cls] of REGELS) {
      const m = re.exec(rest);
      if (m && m[0]) {
        if (plat) {
          uit.push(plat);
          plat = "";
        }
        uit.push(cls ? (
          <span key={k++} className={cls}>
            {m[0]}
          </span>
        ) : (
          m[0]
        ));
        rest = rest.slice(m[0].length);
        raak = true;
        break;
      }
    }
    if (!raak) {
      plat += rest[0];
      rest = rest.slice(1);
    }
  }
  if (plat) uit.push(plat);
  return uit;
}

export function CodeBlock({ code, filename, language = "tsx", highlight = [], lineNumbers = true, className, ...props }: CodeBlockProps) {
  const [gekopieerd, setGekopieerd] = React.useState(false);
  const regels = code.replace(/\n$/, "").split("\n");

  const kopieer = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setGekopieerd(true);
      window.setTimeout(() => setGekopieerd(false), 1600);
    } catch {
      /* geen toegang tot het klembord */
    }
  };

  return (
    <div className={cn("w-full max-w-2xl overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c10] text-[13px] shadow-2xl shadow-black/25", className)} {...props}>
      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2 text-xs text-neutral-400">
          <span className="rounded-md bg-white/[0.06] px-2 py-0.5 font-medium uppercase tracking-wide text-neutral-300">{language}</span>
          {filename && <span className="truncate font-mono">{filename}</span>}
        </div>
        <button
          type="button"
          onClick={kopieer}
          aria-label={gekopieerd ? "Gekopieerd" : "Kopieer code"}
          className="relative grid size-8 place-items-center rounded-lg text-neutral-400 transition hover:bg-white/[0.06] hover:text-white"
        >
          <svg viewBox="0 0 24 24" className={cn("size-4 transition duration-300", gekopieerd && "scale-50 opacity-0")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
            <rect x="8" y="8" width="12" height="12" rx="2.5" />
            <path d="M16 8V6.5A2.5 2.5 0 0 0 13.5 4h-7A2.5 2.5 0 0 0 4 6.5v7A2.5 2.5 0 0 0 6.5 16H8" />
          </svg>
          <svg viewBox="0 0 24 24" className={cn("absolute size-4 text-emerald-400 transition duration-300", !gekopieerd && "scale-50 opacity-0")} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </button>
      </div>
      <pre className="overflow-x-auto py-4 font-mono leading-6 text-neutral-200">
        <code className="grid min-w-max">
          {regels.map((r, i) => (
            <span key={i} className={cn("min-h-6 px-4", highlight.includes(i + 1) && "bg-sky-400/[0.08] shadow-[inset_2px_0_0_var(--color-sky-400)]")}>
              {lineNumbers && <span className="mr-5 inline-block w-5 select-none text-right text-neutral-600">{i + 1}</span>}
              {kleur(r)}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
