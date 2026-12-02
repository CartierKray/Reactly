"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Swipe Cards
 *
 * Een stapel kaarten die je weg kunt vegen, zoals in een datingapp: sleep
 * naar links of rechts en de kaart vliegt weg en schuift achteraan. Met
 * knoppen voor wie liever klikt; onSwipe vertelt welke kant op.
 */

export interface SwipeCardsProps extends React.HTMLAttributes<HTMLDivElement> {
  cards: React.ReactNode[];
  onSwipe?: (index: number, direction: "left" | "right") => void;
}

const DREMPEL = 110;

export function SwipeCards({ cards, onSwipe, className, ...props }: SwipeCardsProps) {
  const [volgorde, setVolgorde] = React.useState(() => cards.map((_, i) => i));
  const [sleep, setSleep] = React.useState({ x: 0, y: 0 });
  const [sleept, setSleept] = React.useState(false);
  const [weg, setWeg] = React.useState(0);
  const start = React.useRef({ x: 0, y: 0 });

  const veeg = (richting: -1 | 1) => {
    if (weg) return;
    const boven = volgorde[0];
    setWeg(richting);
    onSwipe?.(boven, richting < 0 ? "left" : "right");
    window.setTimeout(() => {
      setVolgorde((v) => [...v.slice(1), v[0]]);
      setWeg(0);
      setSleep({ x: 0, y: 0 });
    }, 280);
  };

  return (
    <div className={cn("flex flex-col items-center gap-6", className)} {...props}>
      <div className="relative h-80 w-64">
        {volgorde.slice(0, 3).map((kaart, plek) => {
          const boven = plek === 0;
          const x = boven ? (weg ? weg * 520 : sleep.x) : 0;
          const y = boven ? sleep.y : plek * 12;
          return (
            <div
              key={kaart}
              aria-hidden={!boven}
              className={cn("absolute inset-0 touch-none select-none overflow-hidden rounded-3xl shadow-xl", boven ? "cursor-grab active:cursor-grabbing" : "pointer-events-none")}
              style={{
                zIndex: 10 - plek,
                transform: `translate(${x}px, ${y}px) rotate(${boven ? x * 0.06 : 0}deg) scale(${1 - plek * 0.05})`,
                transition: boven && sleept ? "none" : "transform 320ms cubic-bezier(0.3, 0.9, 0.3, 1)",
              }}
              onPointerDown={(e) => {
                if (!boven) return;
                start.current = { x: e.clientX - sleep.x, y: e.clientY - sleep.y };
                setSleept(true);
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (boven && sleept) setSleep({ x: e.clientX - start.current.x, y: (e.clientY - start.current.y) * 0.4 });
              }}
              onPointerUp={() => {
                if (!boven || !sleept) return;
                setSleept(false);
                if (Math.abs(sleep.x) > DREMPEL) veeg(sleep.x < 0 ? -1 : 1);
                else setSleep({ x: 0, y: 0 });
              }}
            >
              {cards[kaart]}
            </div>
          );
        })}
      </div>
      <div className="flex gap-4">
        <button
          type="button"
          aria-label="Niet voor mij"
          onClick={() => veeg(-1)}
          className="grid size-12 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-500 shadow-sm transition hover:scale-105 hover:text-rose-500 active:scale-95 dark:border-white/10 dark:bg-neutral-900 dark:text-white/60"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Bewaren"
          onClick={() => veeg(1)}
          className="grid size-12 place-items-center rounded-full bg-neutral-950 text-white shadow-sm transition hover:scale-105 active:scale-95 dark:bg-white dark:text-neutral-950"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="M12 20.5s-7.5-4.6-9.3-9.4C1.4 7.6 3.6 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4c3.6 0 5.8 3.6 4.5 7.1-1.8 4.8-9.3 9.4-9.3 9.4Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
