import { ArrowButton } from "@/components/bibliotheek/arrow-button";

export default function ArrowButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 p-8 text-center">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-500 dark:text-white/50">Klaar voor de volgende stap?</p>
        <h3 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white">Laten we iets moois bouwen</h3>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <ArrowButton>Start je project</ArrowButton>
        <ArrowButton variant="light">Bekijk ons werk</ArrowButton>
      </div>
    </div>
  );
}
