import { cn } from "@/lib/utils";

/**
 * components/site/Brand.tsx
 *
 * Het Reactly-logo zoals het altijd was (het SVG-bestand "BeterLeaseSVG"):
 * "Reactly" in vet cursief, Segoe UI / Helvetica Neue. Nu als tekst in
 * `currentColor` in plaats van twee losse SVG's (wit en zwart) van 800px
 * breed met een lege rechterhelft: identiek beeld, volgt het thema en kost
 * geen extra verzoek.
 */
/** Het lettertype van het logo, ook voor grote watermerken van het woordmerk. */
export const WOORDMERK_FONT = { fontFamily: "'Segoe UI', 'Helvetica Neue', Helvetica, Arial, sans-serif" } as const;

/**
 * Met een glans die af en toe door de letters trekt, en meteen als je over de
 * link beweegt (.woordmerk in globals.css; niet bij "beweging verminderen").
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      translate="no"
      data-tekst="Reactly"
      className={cn("woordmerk select-none text-[1.6rem] font-bold italic leading-none tracking-[-0.01em]", className)}
      style={WOORDMERK_FONT}
    >
      Reactly
    </span>
  );
}

/** Het logo van deze site: "Reactly", een streepje en ALL ACCESS ernaast. */
export function AllAccessMerk({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Wordmark className="text-[1.5rem]" />
      <span aria-hidden className="h-4 w-px bg-current opacity-30" />
      <span translate="no" className="whitespace-nowrap text-[9.5px] font-semibold uppercase leading-none tracking-[0.2em] opacity-85">
        All Access
      </span>
    </span>
  );
}

/**
 * Het logo als groot watermerk: dezelfde vette cursieve letters, zacht
 * weglopend naar transparant. Puur decoratie (aria-hidden).
 */
export function WoordmerkWatermerk({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      translate="no"
      className={cn(
        "pointer-events-none block select-none bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_10%,rgba(255,255,255,0)_85%)] bg-clip-text font-bold italic leading-[0.8] tracking-[-0.04em] text-transparent",
        className,
      )}
      style={WOORDMERK_FONT}
    >
      Reactly
    </span>
  );
}
