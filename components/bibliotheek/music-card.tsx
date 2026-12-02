"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Music Card
 *
 * Een kleine muziekspeler: hoes met een equalizer die danst tijdens het
 * afspelen, een voortgangsbalk die je kunt aanklikken, en knoppen voor
 * vorige, afspelen en volgende. Alleen de weergave; koppel je eigen audio
 * via onPlayChange en de tijden.
 */

export interface Track {
  title: string;
  artist: string;
  /** Duur in seconden. */
  duration: number;
  cover?: string;
}

export interface MusicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tracks: Track[];
  onPlayChange?: (playing: boolean, index: number) => void;
}

const tijd = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function MusicCard({ tracks, onPlayChange, className, ...props }: MusicCardProps) {
  const [index, setIndex] = React.useState(0);
  const [speelt, setSpeelt] = React.useState(false);
  const [positie, setPositie] = React.useState(0);
  const nummer = tracks[index];

  React.useEffect(() => {
    if (!speelt) return;
    const t = window.setInterval(() => setPositie((p) => p + 1), 1000);
    return () => window.clearInterval(t);
  }, [speelt]);

  React.useEffect(() => {
    if (positie < nummer.duration) return;
    setIndex((i) => (i + 1) % tracks.length);
    setPositie(0);
  }, [positie, nummer.duration, tracks.length]);

  const wissel = (stap: number) => {
    setIndex((i) => (i + stap + tracks.length) % tracks.length);
    setPositie(0);
  };
  const speel = () => {
    setSpeelt((s) => !s);
    onPlayChange?.(!speelt, index);
  };

  return (
    <div className={cn("w-full max-w-xs rounded-3xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <div className="relative aspect-square overflow-hidden rounded-2xl" style={nummer.cover ? undefined : { background: "radial-gradient(circle at 30% 25%, #f472b6, transparent 55%), radial-gradient(circle at 75% 75%, #6366f1, transparent 55%), #1e1b4b" }}>
        {nummer.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={nummer.cover} alt="" className="size-full object-cover" />
        )}
        <div aria-hidden className="absolute bottom-3 left-3 flex h-7 items-end gap-[3px]">
          {[0.2, 0.5, 0.1, 0.35, 0.65].map((d, i) => (
            <span
              key={i}
              className={cn("w-1 origin-bottom rounded-full bg-white/90", speelt ? "h-full motion-safe:animate-music-bar" : "h-1.5")}
              style={{ animationDelay: `${d}s`, transition: "height 300ms" }}
            />
          ))}
        </div>
      </div>

      <div className="mt-4">
        <p className="truncate font-semibold text-neutral-950 dark:text-white">{nummer.title}</p>
        <p className="truncate text-sm text-neutral-500 dark:text-white/50">{nummer.artist}</p>
      </div>

      <div className="mt-4">
        <button
          type="button"
          aria-label="Spoel naar positie"
          className="group relative block h-4 w-full"
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setPositie(Math.floor(((e.clientX - r.left) / r.width) * nummer.duration));
          }}
        >
          <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-neutral-200 dark:bg-white/10" />
          <span className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-neutral-950 transition-[width] duration-1000 ease-linear dark:bg-white" style={{ width: `${(positie / nummer.duration) * 100}%` }} />
        </button>
        <div className="mt-1 flex justify-between text-[11px] tabular-nums text-neutral-500 dark:text-white/45">
          <span>{tijd(positie)}</span>
          <span>-{tijd(nummer.duration - positie)}</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-5">
        <button type="button" onClick={() => wissel(-1)} aria-label="Vorige" className="grid size-10 place-items-center rounded-full text-neutral-700 transition hover:bg-neutral-100 dark:text-white/80 dark:hover:bg-white/10">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="M6 5h2v14H6zM20 5.5v13L9.5 12z" />
          </svg>
        </button>
        <button
          type="button"
          onClick={speel}
          aria-label={speelt ? "Pauzeren" : "Afspelen"}
          className="grid size-14 place-items-center rounded-full bg-neutral-950 text-white shadow-lg transition hover:scale-105 active:scale-95 dark:bg-white dark:text-neutral-950"
        >
          {speelt ? (
            <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden>
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="ml-0.5 size-6" fill="currentColor" aria-hidden>
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
          )}
        </button>
        <button type="button" onClick={() => wissel(1)} aria-label="Volgende" className="grid size-10 place-items-center rounded-full text-neutral-700 transition hover:bg-neutral-100 dark:text-white/80 dark:hover:bg-white/10">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
            <path d="M16 5h2v14h-2zM4 5.5v13L14.5 12z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
