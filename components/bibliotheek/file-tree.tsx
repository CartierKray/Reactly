"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * File Tree
 *
 * Een bestandsboom met mappen die soepel open- en dichtklappen en iconen
 * die per bestandstype kleuren. Klik een bestand om het te selecteren; de
 * paden komen terug als "src/app/page.tsx".
 */

export type Bestand = { name: string; children?: Bestand[] };

export interface FileTreeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: Bestand[];
  /** Paden van mappen die openstaan. */
  defaultOpen?: string[];
  active?: string;
  defaultActive?: string;
  onSelect?: (path: string) => void;
}

const KLEUREN: Record<string, string> = {
  tsx: "text-sky-500",
  ts: "text-blue-500",
  css: "text-violet-500",
  json: "text-amber-500",
  md: "text-neutral-400",
  svg: "text-emerald-500",
  png: "text-emerald-500",
};

function MapIcoon({ open }: { open: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-amber-400" fill="currentColor" aria-hidden>
      {open ? (
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2h7.4A2.5 2.5 0 0 1 21 9.5V10H7.2a2 2 0 0 0-1.9 1.4L3 18.5z M5.7 12.2A1 1 0 0 1 6.7 11.5H21.6a.8.8 0 0 1 .8 1l-1.8 6A2 2 0 0 1 18.7 20H4a.8.8 0 0 1-.8-1z" />
      ) : (
        <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2h7.4A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />
      )}
    </svg>
  );
}

function BestandIcoon({ naam }: { naam: string }) {
  const ext = naam.split(".").pop() ?? "";
  return (
    <svg viewBox="0 0 24 24" className={cn("size-4 shrink-0", KLEUREN[ext] ?? "text-neutral-400")} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
      <path d="M6.5 3h7.5l4.5 4.5V20a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M13.5 3v5h5" />
    </svg>
  );
}

type KnoopProps = { item: Bestand; pad: string; diepte: number; open: Set<string>; wissel: (p: string) => void; actief?: string; kies: (p: string) => void };

function Knoop({ item, pad, diepte, open, wissel, actief, kies }: KnoopProps) {
  const map = !!item.children;
  const isOpen = open.has(pad);
  return (
    <li role="treeitem" aria-expanded={map ? isOpen : undefined} aria-selected={map ? undefined : actief === pad}>
      <button
        type="button"
        onClick={() => (map ? wissel(pad) : kies(pad))}
        className={cn(
          "flex w-full items-center gap-2 rounded-lg py-1.5 pr-2 text-left text-[13px] transition-colors",
          actief === pad ? "bg-neutral-950 text-white dark:bg-white dark:text-neutral-950" : "text-neutral-700 hover:bg-neutral-100 dark:text-white/70 dark:hover:bg-white/[0.06]",
        )}
        style={{ paddingLeft: 8 + diepte * 14 }}
      >
        {map ? (
          <svg viewBox="0 0 16 16" className={cn("size-3 shrink-0 text-neutral-400 transition-transform duration-200", isOpen && "rotate-90")} aria-hidden>
            <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          <span className="w-3 shrink-0" />
        )}
        {map ? <MapIcoon open={isOpen} /> : <BestandIcoon naam={item.name} />}
        <span className="truncate">{item.name}</span>
      </button>
      {map && (
        <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
          <ul role="group" className="overflow-hidden" ref={(el) => {
              el?.toggleAttribute("inert", !isOpen);
            }}>
            {item.children!.map((k) => (
              <Knoop key={k.name} item={k} pad={`${pad}/${k.name}`} diepte={diepte + 1} open={open} wissel={wissel} actief={actief} kies={kies} />
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}

export function FileTree({ items, defaultOpen = [], active, defaultActive, onSelect, className, ...props }: FileTreeProps) {
  const [open, setOpen] = React.useState(() => new Set(defaultOpen));
  const [eigen, setEigen] = React.useState(defaultActive);
  const actief = active ?? eigen;

  const wissel = (p: string) =>
    setOpen((o) => {
      const n = new Set(o);
      if (n.has(p)) n.delete(p);
      else n.add(p);
      return n;
    });
  const kies = (p: string) => {
    if (active === undefined) setEigen(p);
    onSelect?.(p);
  };

  return (
    <div className={cn("w-full max-w-xs rounded-2xl border border-neutral-200 bg-white p-2 dark:border-white/10 dark:bg-neutral-950", className)} {...props}>
      <ul role="tree" aria-label="Bestanden">
        {items.map((item) => (
          <Knoop key={item.name} item={item} pad={item.name} diepte={0} open={open} wissel={wissel} actief={actief} kies={kies} />
        ))}
      </ul>
    </div>
  );
}
