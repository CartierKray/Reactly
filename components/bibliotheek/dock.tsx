"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Dock
 *
 * Een dock zoals op de Mac: de iconen groeien soepel naar je muis toe, met
 * een label erboven. Ook met het toetsenbord te bedienen; het icoon met de
 * focus groeit dan mee.
 */

type DockMaat = { iconSize: number };
const DockContext = React.createContext<DockMaat>({ iconSize: 44 });

export interface DockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Grootte van een icoon in rust, in px. */
  iconSize?: number;
  /** Grootte van het icoon recht onder de muis, in px. */
  magnification?: number;
  /** Bereik van het vergroten rond de muis, in px. */
  distance?: number;
}

export function Dock({ iconSize = 44, magnification = 72, distance = 150, className, children, onPointerMove, onPointerLeave, ...props }: DockProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  const schaal = React.useCallback(
    (x: number | null) => {
      ref.current?.querySelectorAll<HTMLElement>("[data-dock-item]").forEach((item) => {
        let maat = iconSize;
        if (x !== null) {
          const r = item.getBoundingClientRect();
          const afstand = Math.min(1, Math.abs(x - (r.left + r.width / 2)) / distance);
          maat = iconSize + (magnification - iconSize) * Math.cos((afstand * Math.PI) / 2);
        }
        item.style.width = `${maat.toFixed(1)}px`;
        item.style.height = `${maat.toFixed(1)}px`;
      });
    },
    [iconSize, magnification, distance],
  );

  return (
    <DockContext.Provider value={{ iconSize }}>
      <div
        ref={ref}
        role="toolbar"
        onPointerMove={(e) => {
          onPointerMove?.(e);
          if (e.pointerType !== "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) schaal(e.clientX);
        }}
        onPointerLeave={(e) => {
          onPointerLeave?.(e);
          schaal(null);
        }}
        onFocus={(e) => {
          const r = (e.target as HTMLElement).getBoundingClientRect();
          schaal(r.left + r.width / 2);
        }}
        onBlur={() => schaal(null)}
        className={cn(
          "mx-auto flex w-max items-end gap-2.5 rounded-[1.4rem] border border-black/[0.06] bg-white/70 px-3 pb-2.5 pt-2.5 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.35)] backdrop-blur-xl dark:border-white/10 dark:bg-neutral-900/70",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </DockContext.Provider>
  );
}

export interface DockItemProps extends React.HTMLAttributes<HTMLElement> {
  /** Naam van het icoon: voor het label en voor schermlezers. */
  label: string;
  /** Maak er een link van. */
  href?: string;
  /** Toon een stipje: deze app staat open. */
  active?: boolean;
}

export function DockItem({ label, href, active = false, className, children, ...props }: DockItemProps) {
  const { iconSize } = React.useContext(DockContext);
  const Element = (href ? "a" : "button") as React.ElementType;

  return (
    <Element
      data-dock-item
      href={href}
      type={href ? undefined : "button"}
      aria-label={label}
      className={cn(
        "group/item relative grid shrink-0 place-items-center rounded-2xl border border-black/[0.06] bg-gradient-to-b from-white to-neutral-100 text-neutral-700 shadow-[0_8px_18px_-10px_rgb(0_0_0/0.45)] transition-[width,height] duration-150 ease-out",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-white/10 dark:from-neutral-700 dark:to-neutral-800 dark:text-white",
        className,
      )}
      style={{ width: iconSize, height: iconSize }}
      {...props}
    >
      <span className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-neutral-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover/item:translate-y-0 group-hover/item:opacity-100 group-focus-visible/item:translate-y-0 group-focus-visible/item:opacity-100 dark:bg-white dark:text-neutral-900">
        {label}
      </span>
      <span className="grid size-[52%] place-items-center [&>svg]:size-full">{children}</span>
      {active && <span aria-hidden className="absolute -bottom-[7px] size-1 rounded-full bg-neutral-500 dark:bg-white/70" />}
    </Element>
  );
}
