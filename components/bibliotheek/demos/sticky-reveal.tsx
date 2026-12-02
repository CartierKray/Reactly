import { StickyReveal } from "@/components/bibliotheek/sticky-reveal";

const beeld = (kleur: string, tekst: string) => (
  <div className={`grid size-full min-h-48 place-items-center bg-gradient-to-br text-2xl font-semibold text-white ${kleur}`}>{tekst}</div>
);

export default function StickyRevealDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-3xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white px-6 dark:border-white/10 dark:bg-neutral-950">
        <StickyReveal
          steps={[
            { title: "Eén plek voor alles", text: "Al je aanvragen, klanten en berichten in één overzicht.", visual: beeld("from-sky-400 to-indigo-600", "Overzicht") },
            { title: "Automatisch opvolgen", text: "Herinneringen en mails gaan vanzelf de deur uit, op het juiste moment.", visual: beeld("from-violet-400 to-fuchsia-600", "Automatisering") },
            { title: "Inzicht in groei", text: "Zie per week wat je site oplevert, zonder spreadsheets.", visual: beeld("from-emerald-400 to-teal-600", "Rapportage") },
          ]}
        />
      </div>
    </div>
  );
}
