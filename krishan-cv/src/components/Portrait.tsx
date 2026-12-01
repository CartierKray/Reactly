import Image from "next/image";

import { person } from "@/data/cv";

/**
 * Het portret in de hero. Met `person.photo` ingevuld toont dit de foto; zonder
 * foto een typografisch portret (monogram) in dezelfde verhouding, zodat de
 * compositie in beide gevallen klopt.
 */
export function Portrait() {
  return (
    <figure className="relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-white/[0.09] bg-ink-2">
        {person.photo ? (
          <Image
            src={person.photo}
            alt={`Portret van ${person.name}`}
            fill
            priority
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 26rem, 90vw"
            className="object-cover object-[50%_25%]"
          />
        ) : (
          <div aria-hidden className="absolute inset-0">
            {/* Fijn raster */}
            <svg className="absolute inset-0 size-full text-white/[0.05]" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="portrait-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path d="M32 0H0V32" fill="none" stroke="currentColor" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#portrait-grid)" />
            </svg>
            {/* Monogram */}
            <div className="absolute inset-0 grid place-items-center">
              <span className="display select-none text-[11rem] italic leading-none text-fg sm:text-[13rem]">
                K<span className="text-accent">R</span>
              </span>
            </div>
            {/* Cirkel als compositie-anker */}
            <div className="absolute left-1/2 top-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.08]" />
          </div>
        )}

        {/* Bijschriften in de hoeken, zoals op een editorial portret */}
        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-5 text-[0.66rem] uppercase tracking-[0.2em] text-fg/70">
          <span>Portfolio</span>
          <span>2026</span>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16 text-[0.66rem] uppercase tracking-[0.2em] text-fg/80">
          <span>{person.name}</span>
          <span className="tabular-nums">52.37° N · 4.90° E</span>
        </div>
      </div>
      <figcaption className="sr-only">
        {person.photo ? `Portret van ${person.name}` : `Monogram van ${person.name}`}
      </figcaption>
    </figure>
  );
}
