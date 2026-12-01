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
