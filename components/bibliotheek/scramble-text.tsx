"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Scramble Text
 *
 * Tekst die zich ontcijfert: willekeurige tekens die letter voor letter op
 * hun plek vallen. Bij het in beeld komen, of telkens bij hover. Schermlezers
 * lezen meteen de echte tekst.
 */

export interface ScrambleTextProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** De tekst die tevoorschijn komt. */
  text: string;
  /** Duur van het ontcijferen in ms. */
  duration?: number;
  /** Wanneer: als hij in beeld komt, of bij hover. */
  trigger?: "view" | "hover";
  /** Tekens waaruit de ruis bestaat. */
  characters?: string;
}

const TEKENS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/";

export function ScrambleText({ text, duration = 1200, trigger = "view", characters = TEKENS, className, onPointerEnter, ...props }: ScrambleTextProps) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const [weergave, setWeergave] = React.useState(text);
  const frame = React.useRef(0);

  const speel = React.useCallback(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    cancelAnimationFrame(frame.current);
    const begin = performance.now();
    const tik = (nu: number) => {
      const p = Math.min(1, (nu - begin) / duration);
      const vast = Math.floor(p * text.length);
      setWeergave(
        text
          .split("")
          .map((teken, i) => (i < vast || teken === " " ? teken : characters[Math.floor(Math.random() * characters.length)]))
          .join(""),
      );
      if (p < 1) frame.current = requestAnimationFrame(tik);
    };
    frame.current = requestAnimationFrame(tik);
  }, [text, duration, characters]);

  React.useEffect(() => {
    setWeergave(text);
    if (trigger !== "view") return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      speel();
      io.disconnect();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [text, trigger, speel]);

  return (
    <span
      ref={ref}
      aria-label={text}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        if (trigger === "hover") speel();
      }}
      className={cn("inline-block whitespace-pre font-mono tabular-nums", className)}
      {...props}
    >
      <span aria-hidden>{weergave}</span>
    </span>
  );
}
