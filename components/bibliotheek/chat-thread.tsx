"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Chat Thread
 *
 * Een gesprek dat zich vanzelf afspeelt: jouw berichten rechts, de andere
 * kant links met eerst drie typende puntjes. Start als het in beeld komt,
 * scrolt mee en begint desgewenst opnieuw. Mooi voor een hero of uitleg.
 */

export type ChatBericht = { from: "me" | "them"; text: string };

export interface ChatThreadProps extends React.HTMLAttributes<HTMLDivElement> {
  messages: ChatBericht[];
  name?: string;
  status?: string;
  /** Opnieuw beginnen na het laatste bericht. */
  loop?: boolean;
}

export function ChatThread({ messages, name = "Reactly", status = "Reageert binnen een uur", loop = true, className, ...props }: ChatThreadProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const lijst = React.useRef<HTMLDivElement>(null);
  const [gestart, setGestart] = React.useState(false);
  const [aantal, setAantal] = React.useState(0);
  const [typt, setTypt] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAantal(messages.length);
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setGestart(true);
        io.disconnect();
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [messages.length]);

  React.useEffect(() => {
    if (!gestart) return;
    let t: number;
    if (aantal >= messages.length) {
      if (!loop) return;
      t = window.setTimeout(() => setAantal(0), 4200);
    } else if (messages[aantal].from === "them" && !typt) {
      t = window.setTimeout(() => setTypt(true), 600);
    } else if (typt) {
      t = window.setTimeout(() => {
        setTypt(false);
        setAantal((a) => a + 1);
      }, 1400);
    } else {
      t = window.setTimeout(() => setAantal((a) => a + 1), 900);
    }
    return () => window.clearTimeout(t);
  }, [gestart, aantal, typt, messages, loop]);

  React.useEffect(() => {
    const el = lijst.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [aantal, typt]);

  return (
    <div
      ref={ref}
      className={cn("flex h-[26rem] w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-xl shadow-neutral-900/5 dark:border-white/10 dark:bg-neutral-950", className)}
      {...props}
    >
      <div className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3 dark:border-white/[0.06]">
        <span className="relative grid size-9 place-items-center rounded-full bg-neutral-950 text-sm font-bold italic text-white dark:bg-white dark:text-neutral-950">
          {name.charAt(0)}
          <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-neutral-950" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-neutral-950 dark:text-white">{name}</p>
          <p className="text-xs text-neutral-500 dark:text-white/45">{status}</p>
        </div>
      </div>

      <div ref={lijst} className="flex-1 space-y-2 overflow-y-auto px-4 py-4 [scrollbar-width:none]" aria-live="polite">
        {messages.slice(0, aantal).map((b, i) => (
          <div key={i} className={cn("flex motion-safe:animate-chat-in", b.from === "me" ? "justify-end" : "justify-start")}>
            <p
              className={cn(
                "max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                b.from === "me" ? "rounded-br-md bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "rounded-bl-md bg-neutral-100 text-neutral-800 dark:bg-white/[0.08] dark:text-white/85",
              )}
            >
              {b.text}
            </p>
          </div>
        ))}
        {typt && (
          <div className="flex motion-safe:animate-chat-in" aria-label={`${name} typt`}>
            <span className="flex gap-1 rounded-2xl rounded-bl-md bg-neutral-100 px-3.5 py-3 dark:bg-white/[0.08]">
              {[0, 1, 2].map((i) => (
                <span key={i} className="size-1.5 rounded-full bg-neutral-400 motion-safe:animate-chat-dot dark:bg-white/50" style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </span>
          </div>
        )}
      </div>

      <div aria-hidden className="m-3 flex h-11 items-center justify-between rounded-2xl border border-neutral-200 pl-4 pr-1.5 text-sm text-neutral-400 dark:border-white/10 dark:text-white/35">
        Typ een bericht…
        <span className="grid size-8 place-items-center rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" />
          </svg>
        </span>
      </div>
    </div>
  );
}
