import { KbdCombo } from "@/components/bibliotheek/kbd";

const SNELTOETSEN = [
  { taak: "Zoeken", toetsen: ["⌘", "K"] },
  { taak: "Opslaan", toetsen: ["⌘", "S"] },
  { taak: "Nieuw project", toetsen: ["⌘", "⇧", "N"] },
  { taak: "Sluiten", toetsen: ["Esc"] },
];

export default function KbdDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-xs divide-y divide-neutral-100 rounded-2xl border border-neutral-200 bg-white px-4 dark:divide-white/[0.06] dark:border-white/10 dark:bg-neutral-950">
        {SNELTOETSEN.map((s) => (
          <div key={s.taak} className="flex items-center justify-between py-3 text-sm text-neutral-700 dark:text-white/75">
            {s.taak}
            <KbdCombo keys={s.toetsen} />
          </div>
        ))}
      </div>
    </div>
  );
}
