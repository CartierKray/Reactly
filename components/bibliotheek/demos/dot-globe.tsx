import { DotGlobe } from "@/components/bibliotheek/dot-globe";

export default function DotGlobeDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-8 p-6">
      <DotGlobe className="w-72 max-w-full" />
      <div className="hidden max-w-[14rem] md:block">
        <p className="text-2xl font-semibold tracking-tight text-neutral-950 dark:text-white">Klanten in 14 landen</p>
        <p className="mt-2 text-sm leading-relaxed text-neutral-500 dark:text-white/50">Sleep de bol om rond te kijken. Elke stip die pulseert is een vestiging.</p>
      </div>
    </div>
  );
}
