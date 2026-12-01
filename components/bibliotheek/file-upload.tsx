"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * File Upload
 *
 * Een sleepvak voor bestanden: de rand gaat lopen en het vak licht op zodra
 * je iets eroverheen sleept. Gekozen bestanden komen in een nette lijst met
 * soort, grootte en een knop om te verwijderen. Klikken werkt ook.
 */

export interface FileUploadProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  onFiles?: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  /** Maximale grootte per bestand in MB. */
  maxSizeMb?: number;
}

const grootte = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} kB`);

export function FileUpload({ onFiles, accept, multiple = true, maxSizeMb = 10, className, ...props }: FileUploadProps) {
  const [bestanden, setBestanden] = React.useState<File[]>([]);
  const [sleep, setSleep] = React.useState(false);
  const [fout, setFout] = React.useState<string | null>(null);
  const veld = React.useRef<HTMLInputElement>(null);

  const voegToe = (lijst: FileList | null) => {
    if (!lijst) return;
    const nieuw = Array.from(lijst);
    const tegroot = nieuw.filter((f) => f.size > maxSizeMb * 1024 * 1024);
    setFout(tegroot.length ? `${tegroot.map((f) => f.name).join(", ")} is groter dan ${maxSizeMb} MB.` : null);
    const goed = nieuw.filter((f) => f.size <= maxSizeMb * 1024 * 1024);
    const volgende = multiple ? [...bestanden, ...goed] : goed.slice(0, 1);
    setBestanden(volgende);
    onFiles?.(volgende);
  };

  return (
    <div className={cn("w-full", className)} {...props}>
      <button
        type="button"
        onClick={() => veld.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setSleep(true);
        }}
        onDragLeave={() => setSleep(false)}
        onDrop={(e) => {
          e.preventDefault();
          setSleep(false);
          voegToe(e.dataTransfer.files);
        }}
        className={cn(
          "group/up relative flex w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-10 text-center transition-all duration-300",
          sleep ? "scale-[1.01] border-indigo-500 bg-indigo-500/5" : "border-neutral-200 bg-white hover:border-neutral-300 dark:border-white/15 dark:bg-neutral-950 dark:hover:border-white/25",
        )}
      >
        <span className={cn("grid size-14 place-items-center rounded-2xl transition-all duration-300", sleep ? "-translate-y-1 bg-indigo-500 text-white" : "bg-neutral-100 text-neutral-600 group-hover/up:-translate-y-0.5 dark:bg-white/10 dark:text-white/70")}>
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
            <path d="M12 16V4m0 0-4.5 4.5M12 4l4.5 4.5M5 15v3a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="mt-4 text-sm font-semibold text-neutral-950 dark:text-white">{sleep ? "Laat maar los" : "Sleep je bestanden hierheen"}</span>
        <span className="mt-1 text-xs text-neutral-500 dark:text-white/50">of klik om te kiezen · max. {maxSizeMb} MB per bestand</span>
      </button>
      <input ref={veld} type="file" accept={accept} multiple={multiple} className="sr-only" onChange={(e) => voegToe(e.target.files)} />
      {fout && (
        <p role="alert" className="mt-3 text-xs text-red-600 dark:text-red-400">
          {fout}
        </p>
      )}
      {bestanden.length > 0 && (
        <ul className="mt-4 space-y-2">
          {bestanden.map((f, i) => (
            <li key={`${f.name}-${i}`} className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 py-3 text-sm dark:border-white/10 dark:bg-neutral-950">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-neutral-100 text-[10px] font-bold uppercase text-neutral-600 dark:bg-white/10 dark:text-white/70">{f.name.split(".").pop()?.slice(0, 4)}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-neutral-950 dark:text-white">{f.name}</span>
                <span className="text-xs text-neutral-500 dark:text-white/50">{grootte(f.size)}</span>
              </span>
              <button
                type="button"
                aria-label={`${f.name} verwijderen`}
                onClick={() => {
                  const volgende = bestanden.filter((_, j) => j !== i);
                  setBestanden(volgende);
                  onFiles?.(volgende);
                }}
                className="grid size-8 place-items-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 dark:hover:bg-white/10 dark:hover:text-white"
              >
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden>
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
