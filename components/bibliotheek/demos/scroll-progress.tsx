"use client";

import * as React from "react";

import { ScrollProgress } from "@/components/bibliotheek/scroll-progress";

export default function ScrollProgressDemo() {
  const vak = React.useRef<HTMLDivElement>(null);
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="relative h-[22rem] w-full max-w-lg overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <ScrollProgress target={vak} className="absolute" height={3} />
        <div ref={vak} className="h-full overflow-y-auto px-7 py-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-500">Blog · 4 min lezen</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">Zo laad je je site in minder dan een seconde</h3>
          {Array.from({ length: 6 }, (_, i) => (
            <p key={i} className="mt-4 text-sm leading-relaxed text-neutral-600 dark:text-white/60">
              Snelheid is geen bijzaak: elke tiende seconde kost conversie. Begin bij je afbeeldingen, laad alleen wat nodig is en laat de server het zware werk doen. Scroll verder en kijk hoe de balk bovenin meeloopt.
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
