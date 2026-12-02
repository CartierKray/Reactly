"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Terminal
 *
 * Een terminalvenster dat commando's teken voor teken typt en de uitvoer
 * eronder laat verschijnen. Begint pas als het in beeld komt, loopt
 * desgewenst opnieuw en toont alles meteen bij "beweging verminderen".
 */

export type TerminalRegel = { text: string; type?: "command" | "output" | "success" };

export interface TerminalProps extends React.HTMLAttributes<HTMLDivElement> {
  lines: TerminalRegel[];
  title?: string;
  /** Milliseconden per getypt teken (ongeveer). */
  speed?: number;
  /** Opnieuw beginnen na de laatste regel. */
  loop?: boolean;
}

const Cursor = () => <span aria-hidden className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-neutral-300 motion-safe:animate-terminal-caret" />;

export function Terminal({ lines, title = "zsh", speed = 42, loop = true, className, ...props }: TerminalProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [gestart, setGestart] = React.useState(false);
  const [rij, setRij] = React.useState(0);
  const [tekens, setTekens] = React.useState(0);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRij(lines.length);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setGestart(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lines.length]);

  React.useEffect(() => {
    if (!gestart) return;
    let t: number;
    if (rij >= lines.length) {
      if (!loop) return;
      t = window.setTimeout(() => {
        setRij(0);
        setTekens(0);
      }, 3200);
    } else {
      const regel = lines[rij];
      const commando = (regel.type ?? "command") === "command";
      if (commando && tekens < regel.text.length) {
        t = window.setTimeout(() => setTekens((n) => n + 1), speed * (0.5 + Math.random()));
      } else {
        t = window.setTimeout(
          () => {
            setRij((r) => r + 1);
            setTekens(0);
          },
          commando ? 420 : 160,
        );
      }
    }
    return () => window.clearTimeout(t);
  }, [gestart, rij, tekens, lines, speed, loop]);

  return (
    <div
      ref={ref}
      className={cn("w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-neutral-950 font-mono text-[13px] leading-relaxed text-neutral-300 shadow-2xl shadow-black/30", className)}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.03] px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="flex-1 text-center text-xs text-neutral-500">{title}</span>
        <span className="w-12" />
      </div>
      <pre className="sr-only">{lines.map((l) => (l.type === "output" || l.type === "success" ? l.text : `$ ${l.text}`)).join("\n")}</pre>
      <div aria-hidden className="min-h-56 space-y-1 p-4">
        {lines.slice(0, Math.min(rij + 1, lines.length)).map((regel, i) => {
          const type = regel.type ?? "command";
          const bezig = i === rij;
          if (bezig && type !== "command") return null;
          return (
            <p key={i} className={cn("whitespace-pre-wrap break-words", type === "output" && "text-neutral-500", type === "success" && "text-emerald-400")}>
              {type === "command" && <span className="mr-2 select-none text-emerald-400">❯</span>}
              {type === "success" && <span className="mr-2">✓</span>}
              <span className={type === "command" ? "text-neutral-100" : undefined}>{bezig ? regel.text.slice(0, tekens) : regel.text}</span>
              {bezig && <Cursor />}
            </p>
          );
        })}
        {rij >= lines.length && (
          <p>
            <span className="mr-2 text-emerald-400">❯</span>
            <Cursor />
          </p>
        )}
      </div>
    </div>
  );
}
