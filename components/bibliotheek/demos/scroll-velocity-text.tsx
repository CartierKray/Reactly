import { ScrollVelocityText } from "@/components/bibliotheek/scroll-velocity-text";

export default function ScrollVelocityTextDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full overflow-y-auto rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <p className="px-6 pt-6 text-xs text-neutral-500 dark:text-white/50">Scroll hard in dit vak.</p>
        <div className="flex h-[40rem] items-start pt-16">
          <ScrollVelocityText text="Websites die verkopen" className="w-full text-neutral-950 dark:text-white" />
        </div>
      </div>
    </div>
  );
}
