/**
 * lib/apparaat.ts  (alleen in de browser aanroepen)
 *
 * Mag dit apparaat de zware 3D-scène (Spline, WebGL) draaien? Alleen op een
 * groot scherm met een muis of trackpad. Op telefoons en tablets kost één
 * scène al honderden MB's; Safari op de iPhone sloot de pagina daardoor af
 * ("Er heeft zich herhaaldelijk een probleem voorgedaan"). Daar staat de
 * render van dezelfde kubus, die zacht zweeft.
 *
 * Ook niet bij "beweging verminderen", Save-Data, een trage verbinding of
 * weinig geheugen (waar de browser dat meldt).
 */

type Verbinding = { saveData?: boolean; effectiveType?: string };

export function magZware3D(): boolean {
  if (typeof window === "undefined") return false;
  if (!window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { connection?: Verbinding; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /^(slow-)?2g$|^3g$/.test(nav.connection.effectiveType)) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory < 4) return false;
  return true;
}
