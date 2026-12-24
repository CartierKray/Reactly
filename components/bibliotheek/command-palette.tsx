"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Command Palette
 *
 * Een ⌘K-menu: zoeken in groepen opdrachten, met de pijltjes kiezen, Enter om
 * uit te voeren en Esc om te sluiten. Opent met ⌘K of Ctrl+K, of toon hem
 * vast in de pagina met inline. Toegankelijk als combobox met listbox.
 */

export interface CommandItem {
  id: string;
  label: string;
  /** Extra zoekwoorden. */
  keywords?: string[];
  /** Sneltoets als tekst, bijvoorbeeld "⌘N". */
  shortcut?: string;
  icon?: React.ReactNode;
  onSelect?: () => void;
}

export interface CommandGroup {
  heading: string;
  items: CommandItem[];
}

export interface CommandPaletteProps {
  groups: CommandGroup[];
  /** Gecontroleerd open of dicht (niet nodig bij inline). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Altijd zichtbaar in de pagina, zonder overlay. */
  inline?: boolean;
  placeholder?: string;
  className?: string;
}

export function CommandPalette({ groups, open: gecontroleerd, onOpenChange, inline = false, placeholder = "Zoek een opdracht…", className }: CommandPaletteProps) {
  const [eigen, setEigen] = React.useState(false);
  const open = inline || (gecontroleerd ?? eigen);
  const zet = React.useCallback(
    (v: boolean) => {
      if (gecontroleerd === undefined) setEigen(v);
      onOpenChange?.(v);
    },
    [gecontroleerd, onOpenChange],
  );
  const [zoek, setZoek] = React.useState("");
  const [index, setIndex] = React.useState(0);
  const veld = React.useRef<HTMLInputElement>(null);
  const lijst = React.useRef<HTMLDivElement>(null);
  const basis = React.useId();

  React.useEffect(() => {
    if (inline) return;
    const sneltoets = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        zet(!open);
      }
    };
    window.addEventListener("keydown", sneltoets);
    return () => window.removeEventListener("keydown", sneltoets);
  }, [inline, open, zet]);

  React.useEffect(() => {
    if (open && !inline) veld.current?.focus();
    if (!open) setZoek("");
  }, [open, inline]);

  const q = zoek.trim().toLowerCase();
  const gefilterd = groups
    .map((g) => ({ ...g, items: g.items.filter((it) => !q || [it.label, ...(it.keywords ?? [])].some((t) => t.toLowerCase().includes(q))) }))
    .filter((g) => g.items.length);
  const plat = gefilterd.flatMap((g) => g.items);

  React.useEffect(() => setIndex(0), [q]);
  // Alleen de lijst schuift mee. scrollIntoView zou bij `inline` ook de pagina verschuiven.
  React.useEffect(() => {
    const bak = lijst.current;
    const keuze = bak?.querySelector(`[data-index="${index}"]`)?.getBoundingClientRect();
    if (!bak || !keuze) return;
    const { top, bottom } = bak.getBoundingClientRect();
    if (keuze.top < top) bak.scrollTop -= top - keuze.top;
    else if (keuze.bottom > bottom) bak.scrollTop += keuze.bottom - bottom;
  }, [index]);

  const voerUit = (it: CommandItem | undefined) => {
    if (!it) return;
    it.onSelect?.();
    if (!inline) zet(false);
  };

  const toets = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (plat.length ? (i + 1) % plat.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (plat.length ? (i - 1 + plat.length) % plat.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      voerUit(plat[index]);
    } else if (e.key === "Escape" && !inline) {
      zet(false);
    }
  };

  if (!open) return null;
  let teller = -1;

  const paneel = (
    <div
      role="dialog"
      aria-modal={!inline}
      aria-label="Opdrachten"
      className={cn(
        "w-full max-w-xl overflow-hidden rounded-2xl border border-neutral-200 bg-white/95 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-neutral-900/95",
        !inline && "animate-[cmdk-in_0.25s_cubic-bezier(.2,.75,.2,1)]",
        className,
      )}
      onKeyDown={toets}
    >
      <div className="flex items-center gap-3 border-b border-neutral-200 px-4 dark:border-white/10">
        <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-neutral-400" aria-hidden>
          <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="m10.5 10.5 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          ref={veld}
          role="combobox"
          aria-expanded
          aria-controls={`${basis}-lijst`}
          aria-activedescendant={plat[index] ? `${basis}-${plat[index].id}` : undefined}
          value={zoek}
          onChange={(e) => setZoek(e.target.value)}
          placeholder={placeholder}
          className="h-14 w-full bg-transparent text-[15px] text-neutral-950 outline-none placeholder:text-neutral-400 dark:text-white"
        />
        <kbd className="rounded-md border border-neutral-200 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 dark:border-white/10 dark:text-white/50">{inline ? "⌘K" : "Esc"}</kbd>
      </div>
      <div ref={lijst} id={`${basis}-lijst`} role="listbox" className="max-h-80 overflow-y-auto p-2">
        {gefilterd.length === 0 ? (
          <p className="px-3 py-10 text-center text-sm text-neutral-500 dark:text-white/50">Niets gevonden voor &ldquo;{zoek}&rdquo;</p>
        ) : (
          gefilterd.map((g) => (
            <div key={g.heading} role="group" aria-label={g.heading} className="mb-1">
              <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-neutral-400 dark:text-white/40">{g.heading}</p>
              {g.items.map((it) => {
                teller += 1;
                const n = teller;
                const gekozen = n === index;
                return (
                  <div
                    key={it.id}
                    id={`${basis}-${it.id}`}
                    role="option"
                    aria-selected={gekozen}
                    data-index={n}
                    onMouseMove={() => setIndex(n)}
                    onClick={() => voerUit(it)}
                    className={cn(
                      "flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
                      gekozen ? "bg-neutral-100 text-neutral-950 dark:bg-white/10 dark:text-white" : "text-neutral-700 dark:text-white/75",
                    )}
                  >
                    {it.icon && <span className="grid size-5 place-items-center text-neutral-500 dark:text-white/55 [&>svg]:size-4">{it.icon}</span>}
                    <span className="flex-1">{it.label}</span>
                    {it.shortcut && <kbd className="text-[11px] text-neutral-400 dark:text-white/40">{it.shortcut}</kbd>}
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>
      <style>{`@keyframes cmdk-in { from { opacity: 0; transform: translateY(-8px) scale(0.98); } }`}</style>
    </div>
  );

  if (inline) return paneel;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-neutral-950/40 px-4 pt-[14vh] backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && zet(false)}>
      {paneel}
    </div>
  );
}
