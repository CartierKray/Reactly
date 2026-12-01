import { LetterPullUp } from "@/components/bibliotheek/letter-pull-up";

export default function LetterPullUpDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center p-8 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-500">Reactly Studio</p>
      <LetterPullUp text="Ontworpen om te bewegen" className="mt-4 justify-center text-5xl font-semibold tracking-tight text-neutral-950 md:text-7xl dark:text-white" />
      <p className="mt-5 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-white/60">Elke letter schuift van onder een rand omhoog, zodra de kop in beeld komt.</p>
    </div>
  );
}
