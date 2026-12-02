"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Data Table
 *
 * Een tabel met zoeken over alle kolommen en sorteren per kolom (oplopend,
 * aflopend, uit). Getallen rechts uitgelijnd, eigen weergave per cel via
 * render, en een nette lege staat als niets past.
 */

export interface Kolom<T> {
  key: keyof T & string;
  label: string;
  align?: "left" | "right";
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: Kolom<T>[];
  rows: T[];
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyText?: string;
  className?: string;
}

export function DataTable<T extends Record<string, unknown>>({ columns, rows, searchable = true, searchPlaceholder = "Zoeken…", emptyText = "Niets gevonden", className }: DataTableProps<T>) {
  const [zoek, setZoek] = React.useState("");
  const [sortering, setSortering] = React.useState<{ key: string; richting: 1 | -1 } | null>(null);

  const q = zoek.trim().toLowerCase();
  const gefilterd = q ? rows.filter((r) => columns.some((c) => String(r[c.key] ?? "").toLowerCase().includes(q))) : rows;
  const zichtbaar = sortering
    ? [...gefilterd].sort((a, b) => {
        const x = a[sortering.key];
        const y = b[sortering.key];
        const v = typeof x === "number" && typeof y === "number" ? x - y : String(x ?? "").localeCompare(String(y ?? ""), "nl", { numeric: true });
        return v * sortering.richting;
      })
    : gefilterd;

  const sorteer = (key: string) =>
    setSortering((s) => (!s || s.key !== key ? { key, richting: 1 } : s.richting === 1 ? { key, richting: -1 } : null));

  return (
    <div className={cn("w-full max-w-3xl overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950", className)}>
      {searchable && (
        <div className="border-b border-neutral-100 p-3 dark:border-white/[0.06]">
          <label className="flex h-9 items-center gap-2 rounded-xl bg-neutral-100 px-3 text-sm dark:bg-white/[0.06]">
            <svg viewBox="0 0 24 24" className="size-4 text-neutral-400 dark:text-white/40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input value={zoek} onChange={(e) => setZoek(e.target.value)} placeholder={searchPlaceholder} aria-label="Zoek in tabel" className="w-full bg-transparent text-neutral-900 outline-none placeholder:text-neutral-400 dark:text-white dark:placeholder:text-white/35" />
          </label>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-100 text-xs uppercase tracking-wide text-neutral-500 dark:border-white/[0.06] dark:text-white/45">
              {columns.map((c) => {
                const actief = sortering?.key === c.key;
                return (
                  <th
                    key={c.key}
                    scope="col"
                    aria-sort={actief ? (sortering!.richting === 1 ? "ascending" : "descending") : undefined}
                    className={cn("px-4 py-3 font-medium", c.align === "right" ? "text-right" : "text-left")}
                  >
                    {c.sortable === false ? (
                      c.label
                    ) : (
                      <button type="button" onClick={() => sorteer(c.key)} className={cn("inline-flex items-center gap-1 uppercase transition hover:text-neutral-900 dark:hover:text-white", actief && "text-neutral-900 dark:text-white")}>
                        {c.label}
                        <svg viewBox="0 0 16 16" className={cn("size-3 transition-transform duration-200", !actief && "opacity-30", actief && sortering!.richting === -1 && "rotate-180")} aria-hidden>
                          <path d="M8 3.5v9M4.5 7 8 3.5 11.5 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {zichtbaar.map((r, i) => (
              <tr key={i} className="border-b border-neutral-100 transition-colors last:border-0 hover:bg-neutral-50 dark:border-white/[0.05] dark:hover:bg-white/[0.03]">
                {columns.map((c) => (
                  <td key={c.key} className={cn("whitespace-nowrap px-4 py-3 text-neutral-700 dark:text-white/75", c.align === "right" && "text-right tabular-nums")}>
                    {c.render ? c.render(r) : String(r[c.key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
            {!zichtbaar.length && (
              <tr>
                <td colSpan={columns.length} className="px-4 py-10 text-center text-sm text-neutral-500 dark:text-white/45">
                  {emptyText}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
