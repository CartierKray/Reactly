"use client";

import { DataTable } from "@/components/bibliotheek/data-table";

const STATUS: Record<string, string> = {
  Betaald: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  Open: "bg-amber-500/10 text-amber-700 dark:text-amber-300",
  Verlopen: "bg-red-500/10 text-red-700 dark:text-red-300",
};

const FACTUREN = [
  { nummer: "2026-041", klant: "Bakkerij Bos", datum: "2026-11-28", bedrag: 1499, status: "Betaald" },
  { nummer: "2026-042", klant: "Studio Lumen", datum: "2026-11-30", bedrag: 3250, status: "Open" },
  { nummer: "2026-039", klant: "Fit & Co", datum: "2026-11-12", bedrag: 890, status: "Verlopen" },
  { nummer: "2026-043", klant: "Groen Advies", datum: "2026-12-01", bedrag: 2100, status: "Open" },
  { nummer: "2026-038", klant: "Atelier Mar", datum: "2026-11-05", bedrag: 4600, status: "Betaald" },
];

export default function DataTableDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <DataTable
        searchPlaceholder="Zoek op klant of nummer"
        rows={FACTUREN}
        columns={[
          { key: "nummer", label: "Factuur" },
          { key: "klant", label: "Klant", render: (r) => <span className="font-medium text-neutral-950 dark:text-white">{r.klant}</span> },
          { key: "datum", label: "Datum", render: (r) => new Date(r.datum).toLocaleDateString("nl-NL", { day: "numeric", month: "short" }) },
          { key: "status", label: "Status", render: (r) => <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS[r.status]}`}>{r.status}</span> },
          { key: "bedrag", label: "Bedrag", align: "right", render: (r) => `€ ${r.bedrag.toLocaleString("nl-NL")}` },
        ]}
      />
    </div>
  );
}
