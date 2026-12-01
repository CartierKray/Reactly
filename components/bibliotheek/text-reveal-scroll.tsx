"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Text Reveal Scroll
 *
 * Een alinea waarvan de woorden één voor één oplichten terwijl je scrolt,
 * van gedempt naar volle kleur. Voor je missie, belofte of grote quote. Werkt
 * in de pagina en in een eigen scrollvak.
 */

export interface TextRevealScrollProps extends React.HTMLAttributes<HTMLParagraphElement> {
  text: string;
  /** Klassen voor de nog niet opgelichte woorden. */
  dimClassName?: string;
}

export function TextRevealScroll({ text, dimClassName = "opacity-20", className, ...props }: TextRevealScrollProps) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const [deel, setDeel] = React.useState(0);
  const woorden = text.split(" ");

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDeel(1);
      return;
    }
    let frame = 0;
    const meet = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const eind = window.innerHeight * 0.3;
      setDeel(Math.min(1, Math.max(0, (start - r.top) / Math.max(1, start - eind + r.height * 0.5))));
    };
    const plan = () => {
      if (!frame) frame = requestAnimationFrame(meet);
    };
    meet();
    document.addEventListener("scroll", plan, { capture: true, passive: true });
    window.addEventListener("resize", plan);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("scroll", plan, { capture: true });
      window.removeEventListener("resize", plan);
    };
  }, []);

  const aan = Math.round(deel * woorden.length);
  return (
    <p ref={ref} aria-label={text} className={cn("flex flex-wrap", className)} {...props}>
      {woorden.map((w, i) => (
        <span key={i} aria-hidden className={cn("mr-[0.28em] transition-opacity duration-300", i < aan ? "opacity-100" : dimClassName)}>
          {w}
        </span>
      ))}
    </p>
  );
}
