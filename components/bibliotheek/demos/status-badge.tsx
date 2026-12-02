import { StatusBadge } from "@/components/bibliotheek/status-badge";

const RIJEN = [
  { naam: "reactly.nl", status: <StatusBadge tone="success" pulse>Live</StatusBadge> },
  { naam: "webshop-noord.nl", status: <StatusBadge tone="info">In review</StatusBadge> },
  { naam: "studio-lumen.nl", status: <StatusBadge tone="warning">Wacht op DNS</StatusBadge> },
  { naam: "fitenco.nl", status: <StatusBadge tone="error">Build mislukt</StatusBadge> },
  { naam: "atelier-mar.nl", status: <StatusBadge>Concept</StatusBadge> },
];

export default function StatusBadgeDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white px-4 dark:divide-white/[0.06] dark:border-white/10 dark:bg-neutral-950">
        {RIJEN.map((r) => (
          <div key={r.naam} className="flex items-center justify-between py-3 text-sm text-neutral-700 dark:text-white/75">
            {r.naam}
            {r.status}
          </div>
        ))}
      </div>
    </div>
  );
}
