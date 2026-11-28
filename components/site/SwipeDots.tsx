"use client";

/**
 * components/site/SwipeDots.tsx
 *
 * Stippen onder een veegrij (.swipe-row / .swipe-row-lg), zoals op apple.com:
 * ze laten zien bij welke kaart je bent. Zet ze direct ná de rij; ze zoeken
 * zelf het vorige element op, dus de rij mag ook een Server Component zijn.
 * Verdwijnen vanaf het scherm waar de rij weer een raster wordt.
 */

import * as React from "react";

import { cn } from "@/lib/utils";

export function SwipeDots({ until = "md", tone = "auto", className }: { until?: "md" | "lg"; tone?: "auto" | "light"; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [count, setCount] = React.useState(0);
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const rail = ref.current?.previousElementSibling as HTMLElement | null;
    if (!rail) return;
    const items = () => (Array.from(rail.children) as HTMLElement[]).filter((el) => el.offsetParent !== null);
    let raf = 0;
    const update = () => {
      raf = 0;
      const list = items();
      setCount(list.length);
      if (!list.length) return;
      // Aan het eind kan de laatste kaart niet meer naar links: dan is hij de actieve.
      if (rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4) return setActive(list.length - 1);
      const start = rail.getBoundingClientRect().left + parseFloat(getComputedStyle(rail).paddingLeft || "0");
      let best = 0;
      let dist = Infinity;
      list.forEach((el, i) => {
        const d = Math.abs(el.getBoundingClientRect().left - start);
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      setActive(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    rail.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      rail.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className={cn("mt-4 flex justify-center gap-1.5", until === "md" ? "md:hidden" : "lg:hidden", className)}>
      {count > 1 &&
        Array.from({ length: count }, (_, i) => (
          <span
            key={i}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500 ease-premium",
              tone === "light" ? (i === active ? "w-5 bg-white/80" : "w-1.5 bg-white/25") : i === active ? "w-5 bg-ink/70" : "w-1.5 bg-ink/20",
            )}
          />
        ))}
    </div>
  );
}
