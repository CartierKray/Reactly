"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Kanban Board
 *
 * Een takenbord met kolommen: sleep kaarten naar een andere kolom, of gebruik
 * de pijltjes op een kaart (ook met het toetsenbord). De kolom waar je boven
 * hangt licht op en tellers lopen mee. Geef onChange mee om op te slaan.
 */

export interface KanbanKaart {
  id: string;
  title: string;
  tag?: string;
  color?: string;
}

export interface KanbanKolom {
  id: string;
  title: string;
  cards: KanbanKaart[];
}

export interface KanbanBoardProps {
  columns: KanbanKolom[];
  onChange?: (columns: KanbanKolom[]) => void;
  className?: string;
}

export function KanbanBoard({ columns, onChange, className }: KanbanBoardProps) {
  const [kolommen, setKolommen] = React.useState(columns);
  const [sleept, setSleept] = React.useState<string | null>(null);
  const [boven, setBoven] = React.useState<string | null>(null);

  const verplaats = (kaartId: string, naar: number) => {
    setKolommen((huidig) => {
      const van = huidig.findIndex((k) => k.cards.some((c) => c.id === kaartId));
      if (van < 0 || naar < 0 || naar >= huidig.length || van === naar) return huidig;
      const kaart = huidig[van].cards.find((c) => c.id === kaartId)!;
      const nieuw = huidig.map((k, i) => (i === van ? { ...k, cards: k.cards.filter((c) => c.id !== kaartId) } : i === naar ? { ...k, cards: [...k.cards, kaart] } : k));
      onChange?.(nieuw);
      return nieuw;
    });
  };

  return (
    <div className={cn("grid w-full gap-4", className)} style={{ gridTemplateColumns: `repeat(${kolommen.length}, minmax(12rem, 1fr))` }}>
      {kolommen.map((kol, k) => (
        <section
          key={kol.id}
          aria-label={kol.title}
          onDragOver={(e) => {
            e.preventDefault();
            setBoven(kol.id);
          }}
          onDragLeave={() => setBoven((b) => (b === kol.id ? null : b))}
          onDrop={(e) => {
            e.preventDefault();
            const id = e.dataTransfer.getData("text/plain");
            if (id) verplaats(id, k);
            setBoven(null);
            setSleept(null);
          }}
          className={cn(
            "flex min-h-64 flex-col rounded-2xl border p-3 transition-colors",
            boven === kol.id ? "border-indigo-400 bg-indigo-500/[0.06]" : "border-neutral-200 bg-neutral-50 dark:border-white/10 dark:bg-white/[0.03]",
          )}
        >
          <div className="mb-3 flex items-center justify-between px-1">
            <p className="text-sm font-semibold text-neutral-950 dark:text-white">{kol.title}</p>
            <span className="rounded-full bg-neutral-200/70 px-2 py-0.5 text-xs font-medium tabular-nums text-neutral-600 dark:bg-white/10 dark:text-white/60">{kol.cards.length}</span>
          </div>
          <ul className="flex flex-1 flex-col gap-2">
            {kol.cards.map((c) => (
              <li
                key={c.id}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", c.id);
                  e.dataTransfer.effectAllowed = "move";
                  setSleept(c.id);
                }}
                onDragEnd={() => {
                  setSleept(null);
                  setBoven(null);
                }}
                className={cn(
                  "group cursor-grab rounded-xl border border-neutral-200 bg-white p-3 shadow-sm transition active:cursor-grabbing dark:border-white/10 dark:bg-neutral-900",
                  sleept === c.id && "rotate-2 opacity-50",
                )}
              >
                {c.tag && (
                  <span className="mb-2 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide" style={{ color: c.color ?? "#6366f1", background: `${c.color ?? "#6366f1"}1a` }}>
                    {c.tag}
                  </span>
                )}
                <p className="text-sm font-medium text-neutral-900 dark:text-white/90">{c.title}</p>
                <div className="mt-2 flex justify-end gap-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                  {[-1, 1].map((stap) => (
                    <button
                      key={stap}
                      type="button"
                      disabled={k + stap < 0 || k + stap >= kolommen.length}
                      onClick={() => verplaats(c.id, k + stap)}
                      aria-label={`Verplaats naar ${kolommen[k + stap]?.title ?? ""}`}
                      className="grid size-6 place-items-center rounded-md text-neutral-500 hover:bg-neutral-100 disabled:invisible dark:text-white/50 dark:hover:bg-white/10"
                    >
                      <svg viewBox="0 0 16 16" className={cn("size-3.5", stap > 0 && "rotate-180")} aria-hidden>
                        <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
