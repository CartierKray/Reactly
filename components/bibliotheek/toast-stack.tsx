"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Toast Stack
 *
 * Meldingen die als een stapel kaarten rechtsonder verschijnen en bij hover
 * uitwaaieren, met een balkje dat de tijd aftelt. Met de hook useToasts voeg
 * je ze overal toe.
 */

export type ToastSoort = "succes" | "info" | "fout";
export interface ToastItem {
  id: number;
  title: string;
  description?: string;
  type?: ToastSoort;
}

export function useToasts(duur = 4500) {
  const [toasts, setToasts] = React.useState<ToastItem[]>([]);
  const teller = React.useRef(0);
  const dismiss = React.useCallback((id: number) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const toast = React.useCallback(
    (t: Omit<ToastItem, "id">) => {
      const id = ++teller.current;
      setToasts((lijst) => [...lijst.slice(-4), { ...t, id }]);
      window.setTimeout(() => dismiss(id), duur);
    },
    [dismiss, duur],
  );
  return { toasts, toast, dismiss };
}

const KLEUR: Record<ToastSoort, string> = { succes: "#10b981", info: "#6366f1", fout: "#ef4444" };

export interface ToastStackProps {
  toasts: ToastItem[];
  onDismiss: (id: number) => void;
  /** Duur in ms (voor het aftelbalkje). */
  duration?: number;
  className?: string;
}

export function ToastStack({ toasts, onDismiss, duration = 4500, className }: ToastStackProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <ol
      aria-live="polite"
      onPointerEnter={() => setOpen(true)}
      onPointerLeave={() => setOpen(false)}
      className={cn("fixed bottom-5 right-5 z-50 flex w-80 flex-col-reverse", className)}
    >
      {toasts.map((t, i) => {
        const vanaf = toasts.length - 1 - i;
        return (
          <li
            key={t.id}
            className="relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.35)] transition-all duration-500 ease-[cubic-bezier(.2,.75,.2,1)] animate-[toast-in_0.45s_cubic-bezier(.2,.75,.2,1)] dark:border-white/10 dark:bg-neutral-900"
            style={{
              marginTop: open ? 8 : vanaf === 0 ? 0 : -56,
              transform: open ? "none" : `scale(${1 - vanaf * 0.05})`,
              opacity: !open && vanaf > 2 ? 0 : 1,
              zIndex: 10 - vanaf,
            }}
          >
            <div className="flex items-start gap-3">
              <span className="mt-1 size-2 shrink-0 rounded-full" style={{ background: KLEUR[t.type ?? "info"] }} />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-neutral-950 dark:text-white">{t.title}</p>
                {t.description && <p className="mt-0.5 text-xs leading-relaxed text-neutral-500 dark:text-white/55">{t.description}</p>}
              </div>
              <button type="button" onClick={() => onDismiss(t.id)} aria-label="Sluiten" className="text-neutral-400 hover:text-neutral-700 dark:hover:text-white">
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <span aria-hidden className="absolute bottom-0 left-0 h-0.5 animate-[toast-tijd_linear_forwards]" style={{ background: KLEUR[t.type ?? "info"], animationDuration: `${duration}ms` }} />
          </li>
        );
      })}
      <style>{`@keyframes toast-in { from { opacity: 0; transform: translateY(16px) scale(0.96); } } @keyframes toast-tijd { from { width: 100%; } to { width: 0%; } }`}</style>
    </ol>
  );
}
