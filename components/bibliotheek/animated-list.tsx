"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Animated List
 *
 * Items die één voor één bovenaan binnenkomen, zoals meldingen op je
 * telefoon: de rest schuift soepel op. Loopt eindeloos door met de items die
 * je meegeeft, en toont er nooit meer dan `max` tegelijk.
 */

export interface AnimatedListProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Tijd tussen twee nieuwe items, in ms. */
  delay?: number;
  /** Maximaal aantal zichtbare items. */
  max?: number;
  /** Na het laatste item opnieuw beginnen. */
  loop?: boolean;
}

export function AnimatedList({ delay = 1700, max = 4, loop = true, className, children, ...props }: AnimatedListProps) {
  const items = React.Children.toArray(children);
  const aantal = items.length;
  const [getoond, setGetoond] = React.useState<{ sleutel: number; index: number }[]>([]);
  const teller = React.useRef(0);

  React.useEffect(() => {
    if (!aantal) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGetoond(Array.from({ length: Math.min(max, aantal) }, (_, i) => ({ sleutel: i, index: i })));
      return;
    }
    const volgende = () => {
      if (!loop && teller.current >= aantal) return;
      const n = teller.current++;
      setGetoond((lijst) => [{ sleutel: n, index: n % aantal }, ...lijst].slice(0, max));
    };
    volgende();
    const id = window.setInterval(volgende, delay);
    return () => window.clearInterval(id);
  }, [aantal, delay, max, loop]);

  return (
    <ul className={cn("flex flex-col", className)} {...props}>
      {getoond.map(({ sleutel, index }) => (
        <li key={sleutel} className="grid motion-safe:animate-list-in">
          {/* Ruimte rond het item, zodat schaduwen niet worden afgesneden. */}
          <div className="-mx-4 -mt-2 min-h-0 overflow-hidden px-4 pb-3 pt-2">{items[index]}</div>
        </li>
      ))}
    </ul>
  );
}
