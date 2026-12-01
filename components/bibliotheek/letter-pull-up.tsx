"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Letter Pull Up
 *
 * Een kop die letter voor letter van onder een rand omhoog schuift zodra hij
 * in beeld komt. Woorden breken netjes af; schermlezers horen de hele zin in
 * één keer. Bij "beweging verminderen" staat de tekst er meteen.
 */

export interface LetterPullUpProps extends Omit<React.HTMLAttributes<HTMLElement>, "children"> {
  text: string;
  /** Tijd tussen twee letters in ms. */
  stagger?: number;
  /** Wachttijd in ms nadat de tekst in beeld kwam. */
  delay?: number;
  /** Het element: "h1" (standaard), "h2", "h3" of "p". */
  as?: "h1" | "h2" | "h3" | "p";
}

export function LetterPullUp({ text, stagger = 28, delay = 0, as: Tag = "h1", className, ...props }: LetterPullUpProps) {
  const ref = React.useRef<HTMLElement>(null);
  const [aan, setAan] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setAan(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let teller = 0;
  return (
    <Tag ref={ref as React.Ref<HTMLHeadingElement>} aria-label={text} className={cn("flex flex-wrap", className)} {...props}>
      {text.split(" ").map((woord, w) => (
        <span key={w} aria-hidden className="mr-[0.25em] inline-flex overflow-hidden pb-[0.08em] last:mr-0">
          {Array.from(woord).map((letter, i) => {
            const n = teller++;
            return (
              <span
                key={i}
                className={cn("inline-block", aan ? "motion-safe:animate-letter-up" : "motion-safe:translate-y-full motion-safe:opacity-0")}
                style={aan ? { animationDelay: `${delay + n * stagger}ms` } : undefined}
              >
                {letter}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
