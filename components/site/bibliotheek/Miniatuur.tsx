"use client";

/**
 * components/site/bibliotheek/Miniatuur.tsx
 *
 * Het live voorbeeld van een component, verkleind tot een kaart: het
 * voorbeeld draait op vaste maat (880×550) en schaalt mee met de kaart. Het
 * draait alleen als de kaart bijna in beeld is (daarbuiten wordt het
 * opgeruimd), en is niet klikbaar of focusbaar (inert): de hele kaart is de
 * link.
 */

import * as React from "react";

import { DEMOS } from "./demos";

const BREED = 880;
const HOOG = 550;

export function Miniatuur({ slug }: { slug: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [zichtbaar, setZichtbaar] = React.useState(false);
  const [schaal, setSchaal] = React.useState(0.4);
  const Demo = DEMOS[slug];

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.setAttribute("inert", "");
    const ro = new ResizeObserver(([e]) => setSchaal(e.contentRect.width / BREED));
    ro.observe(el);
    // Alleen draaien als de kaart (bijna) in beeld is. Kaarten die je voorbij
    // bent, ruimen hun voorbeeld op: anders liepen op een telefoon na wat
    // scrollen tientallen canvassen en animaties tegelijk en sloot Safari af.
    const io = new IntersectionObserver(([e]) => setZichtbaar(e.isIntersecting), { rootMargin: "400px 0px" });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="absolute inset-0 overflow-hidden">
      {zichtbaar && Demo ? (
        <div className="absolute left-0 top-0 grid origin-top-left" style={{ width: BREED, height: HOOG, transform: `scale(${schaal})` }}>
          <Demo />
        </div>
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <span className="h-2 w-16 animate-pulse rounded-full bg-ink/10" />
        </div>
      )}
    </div>
  );
}
