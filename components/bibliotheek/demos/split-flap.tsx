import { SplitFlap } from "@/components/bibliotheek/split-flap";

export default function SplitFlapDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 p-8">
      <p className="text-xs font-medium uppercase tracking-[0.25em] text-neutral-500 dark:text-white/45">Vertrek naar</p>
      <SplitFlap words={["GROEI", "SUCCES", "MEER OMZET", "REACTLY"]} length={10} className="scale-75 sm:scale-100" />
    </div>
  );
}
