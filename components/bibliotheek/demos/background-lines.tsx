import { BackgroundLines } from "@/components/bibliotheek/background-lines";

export default function BackgroundLinesDemo() {
  return (
    <BackgroundLines className="flex size-full min-h-[24rem] items-center justify-center bg-white px-6 dark:bg-neutral-950">
      <div className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-indigo-500">Altijd in beweging</p>
        <h3 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-950 md:text-6xl dark:text-white">Data die stroomt</h3>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-neutral-600 dark:text-white/60">Lichtpulsen reizen langs gebogen lijnen, rustig en eindeloos.</p>
      </div>
    </BackgroundLines>
  );
}
