"use client";

/**
 * components/site/CubeStage.tsx
 *
 * De bewegende Rubik's cube uit de hero, nu ook elders op de site: groot, en
 * afgesneden door het kader waar hij in staat (zet hem met een negatieve
 * positie over de rand van een vlak met overflow-hidden). Dezelfde
 * Spline-scène als in de hero, dus hij beweegt precies zo.
 *
 * Zuinig:
 *  - de 3D-scène laadt pas als het kader bijna in beeld is, en wordt
 *    opgeruimd zodra het ver buiten beeld is (geen stapel WebGL-contexten);
 *  - buiten beeld staat de animatie stil;
 *  - bij "beweging verminderen", Save-Data of een trage verbinding blijft de
 *    render van de kubus staan (zacht zwevend), net als in de hero.
 * Tot de scène geladen is staat dezelfde render er al, dus er verspringt niets.
 */

import * as React from "react";

import { RubikCube } from "./RubikCube";
import { cn } from "@/lib/utils";

type NetworkInformation = { saveData?: boolean; effectiveType?: string };
type SplineApp = { dispose: () => void; stop: () => void; play: () => void; setZoom: (z: number) => void; load: (url: string) => Promise<void> };

export function CubeStage({
  className,
  zoom = 1,
  pose = "front",
}: {
  /** Maat en positie van het vlak (bv. "absolute -right-16 -bottom-24 h-[520px] w-[520px]"). */
  className?: string;
  /** Grootte van de kubus: 1 is zoals in de hero op desktop. */
  zoom?: number;
  /** Stand van de render die er staat tot de scène geladen is. */
  pose?: "classic" | "front" | "tilt";
}) {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [toegestaan, setToegestaan] = React.useState(false);
  const [dichtbij, setDichtbij] = React.useState(false);
  const [geladen, setGeladen] = React.useState(false);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    if (c?.saveData) return;
    if (c?.effectiveType && /^(slow-)?2g$|^3g$/.test(c.effectiveType)) return;
    setToegestaan(true);
  }, []);

  // Laden als het kader bijna in beeld komt, opruimen als het ver weg is.
  React.useEffect(() => {
    const el = wrapRef.current;
    if (!toegestaan || !el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setDichtbij(e.isIntersecting), { rootMargin: "320px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [toegestaan]);

  React.useEffect(() => {
    if (!dichtbij) {
      setGeladen(false);
      return;
    }
    let app: SplineApp | undefined;
    let zicht: IntersectionObserver | undefined;
    let weg = false;
    (async () => {
      const { Application } = await import("@splinetool/runtime");
      if (weg || !canvasRef.current) return;
      const instance = new Application(canvasRef.current, { renderOnDemand: true }) as unknown as SplineApp;
      app = instance;
      await instance.load("/spline/cube.splinecode");
      if (weg) return;
      if (zoom !== 1) instance.setZoom(zoom);
      setGeladen(true);
      if (wrapRef.current) {
        zicht = new IntersectionObserver(([e]) => (e.isIntersecting ? instance.play() : instance.stop()), { threshold: 0 });
        zicht.observe(wrapRef.current);
      }
    })().catch((err) => console.error("Spline kon niet laden", err));
    return () => {
      weg = true;
      zicht?.disconnect();
      app?.dispose();
    };
  }, [dichtbij, zoom]);

  return (
    <div ref={wrapRef} aria-hidden className={cn("pointer-events-none relative", className)}>
      <div className={cn("absolute inset-0 grid place-items-center transition-opacity duration-700", geladen ? "opacity-0" : "opacity-100")}>
        <RubikCube size={Math.round(200 * zoom)} pose={pose} shadow={false} className="animate-float" />
      </div>
      {dichtbij && (
        <div className={cn("absolute inset-0 transition-opacity duration-1000 ease-premium", geladen ? "opacity-100" : "opacity-0")}>
          <canvas ref={canvasRef} className="block h-full w-full" />
        </div>
      )}
    </div>
  );
}
