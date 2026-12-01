"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Ripple Button
 *
 * Een knop die reageert waar je klikt: een kring van licht die vanaf je
 * vinger of cursor uitdijt. Met een zachte druk bij het klikken. Werkt met
 * muis, touch en toetsenbord.
 */

export interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Kleur van de kring. */
  rippleColor?: string;
  /** Duur van de kring in ms. */
  duration?: number;
}

type Kring = { id: number; x: number; y: number; maat: number };

export const RippleButton = React.forwardRef<HTMLButtonElement, RippleButtonProps>(function RippleButton(
  { rippleColor = "rgb(255 255 255 / 0.45)", duration = 650, className, children, onPointerDown, ...props },
  ref,
) {
  const [kringen, setKringen] = React.useState<Kring[]>([]);
  const teller = React.useRef(0);

  const druk = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(e);
    const r = e.currentTarget.getBoundingClientRect();
    const maat = Math.max(r.width, r.height) * 2.2;
    const id = teller.current++;
    setKringen((k) => [...k, { id, x: e.clientX - r.left, y: e.clientY - r.top, maat }]);
    window.setTimeout(() => setKringen((k) => k.filter((x) => x.id !== id)), duration);
  };

  return (
    <button
      ref={ref}
      onPointerDown={druk}
      className={cn(
        "relative isolate inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-full bg-neutral-950 px-6 text-sm font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.15),0_10px_26px_-12px_rgb(0_0_0/0.6)] transition-transform duration-150 active:scale-[0.97]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2 dark:bg-white dark:text-neutral-950 dark:focus-visible:ring-offset-neutral-950",
        className,
      )}
      {...props}
    >
      {kringen.map((k) => (
        <span
          key={k.id}
          aria-hidden
          className="pointer-events-none absolute -z-10 rounded-full motion-safe:animate-ripple"
          style={{ left: k.x - k.maat / 2, top: k.y - k.maat / 2, width: k.maat, height: k.maat, background: rippleColor, animationDuration: `${duration}ms` }}
        />
      ))}
      {children}
    </button>
  );
});
