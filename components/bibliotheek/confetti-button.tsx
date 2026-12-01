"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Confetti Button
 *
 * Een knop die bij een klik een kleine explosie confetti afvuurt, vanuit de
 * knop zelf. Voor het moment van succes: aanmelding, aankoop, mijlpaal.
 * Geen afhankelijkheden; stil bij "beweging verminderen".
 */

export interface ConfettiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  colors?: string[];
  /** Aantal snippers. */
  pieces?: number;
}

export function ConfettiButton({ colors = ["#6366f1", "#ec4899", "#f59e0b", "#10b981", "#22d3ee"], pieces = 28, className, children, onClick, ...props }: ConfettiButtonProps) {
  const ref = React.useRef<HTMLButtonElement>(null);

  const vuur = () => {
    const knop = ref.current;
    if (!knop || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (let i = 0; i < pieces; i++) {
      const s = document.createElement("span");
      const hoek = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
      const kracht = 70 + Math.random() * 90;
      const dx = Math.cos(hoek) * kracht;
      const dy = Math.sin(hoek) * kracht;
      s.setAttribute("aria-hidden", "true");
      Object.assign(s.style, {
        position: "absolute",
        left: "50%",
        top: "50%",
        width: `${5 + Math.random() * 5}px`,
        height: `${3 + Math.random() * 4}px`,
        background: colors[i % colors.length],
        borderRadius: Math.random() > 0.5 ? "999px" : "2px",
        pointerEvents: "none",
        transform: "translate(-50%, -50%)",
        transition: "transform 900ms cubic-bezier(.15,.7,.3,1), opacity 900ms ease-out",
      } as CSSStyleDeclaration);
      knop.appendChild(s);
      requestAnimationFrame(() => {
        s.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy + 60}px)) rotate(${Math.random() * 720}deg)`;
        s.style.opacity = "0";
      });
      window.setTimeout(() => s.remove(), 1000);
    }
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={(e) => {
        vuur();
        onClick?.(e);
      }}
      className={cn(
        "relative inline-flex h-12 items-center justify-center gap-2 rounded-full bg-neutral-950 px-7 text-sm font-medium text-white transition-transform duration-200 active:scale-95 dark:bg-white dark:text-neutral-950",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
