import { TextPathScroll } from "@/components/bibliotheek/text-path-scroll";

export default function TextPathScrollDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-2xl overflow-y-auto rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="grid h-40 place-items-center text-sm text-neutral-500 dark:text-white/50">Scroll in dit vak</div>
        <TextPathScroll text="Websites die verkopen" className="text-neutral-950 dark:text-white" />
        <div className="h-64" />
      </div>
    </div>
  );
}
