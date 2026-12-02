"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Context Menu
 *
 * Een eigen rechtermuisknopmenu voor een vlak: opent precies bij je cursor
 * (en blijft binnen beeld), met iconen, sneltoetsen, scheidingslijnen en
 * rode acties. Op touch opent het na lang drukken. Pijltjes, Enter en
 * Escape werken.
 */

export type MenuItem = { label: string; icon?: React.ReactNode; shortcut?: string; danger?: boolean; onSelect?: () => void } | "separator";

export interface ContextMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  items: MenuItem[];
  children: React.ReactNode;
}

export function ContextMenu({ items, children, className, ...props }: ContextMenuProps) {
  const [plek, setPlek] = React.useState<{ x: number; y: number } | null>(null);
  const [actief, setActief] = React.useState(0);
  const menu = React.useRef<HTMLDivElement>(null);
  const druk = React.useRef<number>();
  const kiesbaar = items.map((it, i) => (it === "separator" ? -1 : i)).filter((i) => i >= 0);

  const open = (x: number, y: number) => {
    const breed = 224;
    const hoog = items.length * 36 + 12;
    setPlek({ x: Math.min(x, window.innerWidth - breed - 8), y: Math.min(y, window.innerHeight - hoog - 8) });
    setActief(kiesbaar[0] ?? 0);
  };
  const sluit = () => setPlek(null);

  React.useEffect(() => {
    if (!plek) return;
    menu.current?.focus();
    const weg = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) sluit();
    };
    document.addEventListener("pointerdown", weg);
    window.addEventListener("scroll", sluit, true);
    window.addEventListener("resize", sluit);
    return () => {
      document.removeEventListener("pointerdown", weg);
      window.removeEventListener("scroll", sluit, true);
      window.removeEventListener("resize", sluit);
    };
  }, [plek]);

  const kies = (i: number) => {
    const it = items[i];
    if (it && it !== "separator") it.onSelect?.();
    sluit();
  };

  return (
    <div
      className={cn("relative", className)}
      onContextMenu={(e) => {
        e.preventDefault();
        open(e.clientX, e.clientY);
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "touch") return;
        const { clientX, clientY } = e;
        druk.current = window.setTimeout(() => open(clientX, clientY), 550);
      }}
      onPointerUp={() => window.clearTimeout(druk.current)}
      onPointerMove={() => window.clearTimeout(druk.current)}
      {...props}
    >
      {children}
      {plek && (
        <div
          ref={menu}
          role="menu"
          tabIndex={-1}
          onKeyDown={(e) => {
            const pos = kiesbaar.indexOf(actief);
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActief(kiesbaar[(pos + 1) % kiesbaar.length]);
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActief(kiesbaar[(pos - 1 + kiesbaar.length) % kiesbaar.length]);
            } else if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              kies(actief);
            } else if (e.key === "Escape" || e.key === "Tab") sluit();
          }}
          className="fixed z-50 w-56 origin-top-left rounded-xl border border-neutral-200 bg-white p-1 shadow-2xl shadow-neutral-900/15 outline-none motion-safe:animate-ctx-in dark:border-white/10 dark:bg-neutral-900 dark:shadow-black/50"
          style={{ left: plek.x, top: plek.y }}
        >
          {items.map((it, i) =>
            it === "separator" ? (
              <div key={`sep-${i}`} role="separator" className="my-1 h-px bg-neutral-100 dark:bg-white/[0.07]" />
            ) : (
              <button
                key={it.label}
                type="button"
                role="menuitem"
                tabIndex={-1}
                onPointerEnter={() => setActief(i)}
                onClick={() => kies(i)}
                className={cn(
                  "flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-left text-sm [&_svg]:size-4",
                  it.danger ? "text-red-600 dark:text-red-400" : "text-neutral-800 dark:text-white/85",
                  i === actief && (it.danger ? "bg-red-500/10" : "bg-neutral-100 dark:bg-white/10"),
                )}
              >
                {it.icon && <span className="grid size-4 place-items-center opacity-70">{it.icon}</span>}
                <span className="flex-1">{it.label}</span>
                {it.shortcut && <span className="text-xs text-neutral-400 dark:text-white/35">{it.shortcut}</span>}
              </button>
            ),
          )}
        </div>
      )}
    </div>
  );
}
