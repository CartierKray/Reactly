"use client";

import * as React from "react";
import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * components/site/Smoke.tsx
 *
 * Rook die langzaam over een donker vlak drijft, zoals in de vorige hero:
 * lagen met `mix-blend-screen`, elk op een eigen tempo. Alleen zichtbaar op
 * donkere vlakken; in licht thema verborgen en dan ook niet geladen.
 *
 * Zuinig, want elke laag is een groot bewegend vlak:
 *  - de lagen bestaan alleen als het vlak (bijna) in beeld is; buiten beeld
 *    worden ze opgeruimd, zodat er nooit rook van drie secties tegelijk drijft;
 *  - op een telefoon één kleinere laag in plaats van drie (Safari op de
 *    iPhone sloot de pagina af bij te veel van zulke lagen);
 *  - geen will-change: de animatie maakt zelf al een laag.
 */

const LAGEN = [
  { src: "/images/smoke1.png", cls: "left-[-50%] top-[-20%] animate-[wave_9s_linear_infinite]" },
  { src: "/images/smoke2.png", cls: "left-[-10%] top-[-60%] animate-[wave_16s_linear_infinite]" },
  { src: "/images/smoke1.png", cls: "right-[-25%] top-[-30%] animate-[wave_12s_linear_infinite] [animation-direction:reverse]" },
];

export default function Smoke({ className, intensity = 0.45, eager = false }: { className?: string; intensity?: number; eager?: boolean }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inBeeld, setInBeeld] = React.useState(false);
  const [klein, setKlein] = React.useState(true);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const zet = () => setKlein(!mq.matches);
    zet();
    mq.addEventListener("change", zet);
    if (!("IntersectionObserver" in window)) {
      setInBeeld(true);
      return () => mq.removeEventListener("change", zet);
    }
    const io = new IntersectionObserver(([e]) => setInBeeld(e.isIntersecting), { rootMargin: "240px 0px" });
    io.observe(el);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", zet);
    };
  }, []);

  const lagen = klein ? LAGEN.slice(0, 1) : LAGEN;
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} style={{ opacity: intensity }}>
      {inBeeld &&
        lagen.map((l, i) => (
          <Image
            key={i}
            src={l.src}
            alt=""
            width={1600}
            height={850}
            sizes={klein ? "1200px" : "2000px"}
            loading={eager ? "eager" : "lazy"}
            className={cn("absolute max-w-none mix-blend-screen", klein ? "w-[1200px]" : "w-[2000px]", l.cls)}
          />
        ))}
    </div>
  );
}
