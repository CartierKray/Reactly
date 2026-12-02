import { InteractiveDots } from "@/components/bibliotheek/interactive-dots";

export default function InteractiveDotsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <InteractiveDots className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="pointer-events-none text-center">
          <p className="text-4xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">Raak het aan</p>
          <p className="mt-2 text-sm text-neutral-500 dark:text-white/50">Beweeg je muis door de stippen.</p>
        </div>
      </InteractiveDots>
    </div>
  );
}
