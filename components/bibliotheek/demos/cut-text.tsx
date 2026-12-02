import { CutText } from "@/components/bibliotheek/cut-text";

export default function CutTextDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-4 p-8 text-center">
      <CutText text="SNIJSCHERP" className="text-6xl text-neutral-950 md:text-8xl dark:text-white" />
      <p className="text-sm text-neutral-500 dark:text-white/45">Ga met je muis over het woord.</p>
    </div>
  );
}
