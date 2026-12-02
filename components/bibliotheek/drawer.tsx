"use client";

import * as React from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

/**
 * Drawer
 *
 * Een paneel dat van onderen inschuift, zoals op een telefoon. Sleep het
 * hendeltje omlaag, druk op Escape of klik ernaast om te sluiten. Zet de
 * focus in het paneel en daarna terug, en blokkeert scrollen erachter.
 */

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function Drawer({ open, onOpenChange, title, description, children, className }: DrawerProps) {
  const paneel = React.useRef<HTMLDivElement>(null);
  const start = React.useRef<number | null>(null);
  const [sleep, setSleep] = React.useState(0);
  const [klaar, setKlaar] = React.useState(false);
  const titelId = React.useId();

  React.useEffect(() => setKlaar(true), []);

  React.useEffect(() => {
    if (!open) return;
    const vorige = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => paneel.current?.focus(), 60);
    const toets = (e: KeyboardEvent) => e.key === "Escape" && onOpenChange(false);
    document.addEventListener("keydown", toets);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", toets);
      document.body.style.overflow = overflow;
      vorige?.focus?.();
    };
  }, [open, onOpenChange]);

  if (!klaar) return null;

  return createPortal(
    <div className={cn("fixed inset-0 z-50 transition-[visibility] duration-500", open ? "visible" : "invisible")} aria-hidden={!open}>
      <div className={cn("absolute inset-0 bg-neutral-950/40 backdrop-blur-[2px] transition-opacity duration-500", open ? "opacity-100" : "opacity-0")} onClick={() => onOpenChange(false)} />
      <div
        ref={paneel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titelId : undefined}
        tabIndex={-1}
        className={cn(
          "absolute inset-x-0 bottom-0 mx-auto max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] border border-b-0 border-neutral-200 bg-white px-6 pb-8 shadow-2xl outline-none dark:border-white/10 dark:bg-neutral-950",
          sleep === 0 && "transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]",
          className,
        )}
        style={{ transform: open ? `translateY(${sleep}px)` : "translateY(105%)" }}
      >
        <div
          className="-mx-6 flex cursor-grab touch-none justify-center pb-4 pt-3 active:cursor-grabbing"
          onPointerDown={(e) => {
            start.current = e.clientY;
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (start.current !== null) setSleep(Math.max(0, e.clientY - start.current));
          }}
          onPointerUp={() => {
            if (sleep > 110) onOpenChange(false);
            start.current = null;
            setSleep(0);
          }}
          onPointerCancel={() => {
            start.current = null;
            setSleep(0);
          }}
        >
          <span className="h-1.5 w-12 rounded-full bg-neutral-300 dark:bg-white/20" />
        </div>
        {title && (
          <h2 id={titelId} className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
            {title}
          </h2>
        )}
        {description && <p className="mt-1 text-sm text-neutral-500 dark:text-white/50">{description}</p>}
        <div className="mt-5">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
