"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Modal Dialog
 *
 * Een venster dat met een zachte zoom en een vervaagde achtergrond opent.
 * Esc of een klik ernaast sluit het, de focus gaat naar het venster en
 * daarna terug naar de knop. Met of zonder eigen state.
 */

export interface ModalDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Een knop die het venster opent (zonder gecontroleerde open). */
  trigger?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export function ModalDialog({ open: gecontroleerd, onOpenChange, trigger, title, description, children, footer, className }: ModalDialogProps) {
  const [eigen, setEigen] = React.useState(false);
  const open = gecontroleerd ?? eigen;
  const zet = (v: boolean) => {
    if (gecontroleerd === undefined) setEigen(v);
    onOpenChange?.(v);
  };
  const paneel = React.useRef<HTMLDivElement>(null);
  const vorige = React.useRef<HTMLElement | null>(null);
  const titelId = React.useId();

  React.useEffect(() => {
    if (!open) return;
    vorige.current = document.activeElement as HTMLElement;
    paneel.current?.focus();
    const esc = (e: KeyboardEvent) => e.key === "Escape" && zet(false);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("keydown", esc);
      vorige.current?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <>
      {trigger && (
        <span onClick={() => zet(true)} className="inline-flex">
          {trigger}
        </span>
      )}
      <div
        className={cn("fixed inset-0 z-50 grid place-items-center p-4 transition-[opacity,visibility] duration-300", open ? "visible opacity-100" : "invisible opacity-0")}
        onMouseDown={(e) => e.target === e.currentTarget && zet(false)}
      >
        <div aria-hidden className="absolute inset-0 -z-10 bg-neutral-950/40 backdrop-blur-sm" />
        <div
          ref={paneel}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titelId}
          tabIndex={-1}
          className={cn(
            "w-full max-w-md rounded-3xl border border-neutral-200 bg-white p-7 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.5)] outline-none transition-all duration-300 ease-[cubic-bezier(.2,.75,.2,1)] dark:border-white/10 dark:bg-neutral-900",
            open ? "translate-y-0 scale-100" : "translate-y-3 scale-95",
            className,
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <h2 id={titelId} className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">
              {title}
            </h2>
            <button type="button" onClick={() => zet(false)} aria-label="Sluiten" className="grid size-8 place-items-center rounded-full text-neutral-500 hover:bg-neutral-100 dark:text-white/60 dark:hover:bg-white/10">
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          {description && <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{description}</p>}
          {children && <div className="mt-5">{children}</div>}
          {footer && <div className="mt-7 flex justify-end gap-2">{footer}</div>}
        </div>
      </div>
    </>
  );
}
