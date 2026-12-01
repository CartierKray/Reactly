"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Typewriter
 *
 * Typt zinnen letter voor letter, wacht even, wist ze weer en gaat door met
 * de volgende. Het tempo wisselt een beetje, zodat het menselijk voelt, en de
 * cursor knippert alleen als er niet getypt wordt.
 */

export interface TypewriterProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** De zinnen die na elkaar getypt worden. */
  words: string[];
  /** Gemiddelde tijd per letter bij het typen, in ms. */
  typeSpeed?: number;
  /** Tijd per letter bij het wissen, in ms. */
  deleteSpeed?: number;
  /** Hoe lang een hele zin blijft staan, in ms. */
  pause?: number;
  /** Na de laatste zin opnieuw beginnen. */
  loop?: boolean;
  /** Klassen voor de cursor. */
  cursorClassName?: string;
}

type Fase = "typen" | "wachten" | "wissen";

function useRustig() {
  const [rustig, setRustig] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const zet = () => setRustig(mq.matches);
    zet();
    mq.addEventListener("change", zet);
    return () => mq.removeEventListener("change", zet);
  }, []);
  return rustig;
}

export function Typewriter({
  words,
  typeSpeed = 70,
  deleteSpeed = 35,
  pause = 1800,
  loop = true,
  className,
  cursorClassName,
  ...props
}: TypewriterProps) {
  const [tekst, setTekst] = React.useState("");
  const [fase, setFase] = React.useState<Fase>("typen");
  const [woord, setWoord] = React.useState(0);
  const rustig = useRustig();
  const sleutel = words.join("\u0000");

  React.useEffect(() => {
    const doel = words[woord % Math.max(1, words.length)] ?? "";
    if (rustig) {
      setTekst(doel);
      return;
    }
    let t = 0;
    if (fase === "typen") {
      if (tekst.length < doel.length) {
        t = window.setTimeout(() => setTekst(doel.slice(0, tekst.length + 1)), typeSpeed * (0.55 + Math.random() * 0.9));
      } else {
        setFase("wachten");
      }
    } else if (fase === "wachten") {
      if (!loop && woord === words.length - 1) return;
      t = window.setTimeout(() => setFase("wissen"), pause);
    } else if (tekst.length > 0) {
      t = window.setTimeout(() => setTekst(tekst.slice(0, -1)), deleteSpeed);
    } else {
      setWoord((w) => (w + 1) % Math.max(1, words.length));
      setFase("typen");
    }
    return () => window.clearTimeout(t);
    // `sleutel` staat voor de inhoud van `words`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tekst, fase, woord, sleutel, typeSpeed, deleteSpeed, pause, loop, rustig]);

  return (
    <span className={cn("inline-flex items-baseline", className)} {...props}>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden className="whitespace-pre">
        {tekst || "​"}
      </span>
      <span
        aria-hidden
        className={cn(
          "ml-[0.06em] inline-block h-[1.05em] w-[0.07em] min-w-[2px] translate-y-[0.14em] rounded-full bg-current",
          fase === "wachten" && "motion-safe:animate-caret",
          cursorClassName,
        )}
      />
    </span>
  );
}
