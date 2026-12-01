import { Tooltip } from "@/components/bibliotheek/tooltip";

export default function TooltipDemo() {
  const knop = "h-10 rounded-full border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-800 dark:border-white/15 dark:bg-neutral-900 dark:text-white/85";
  return (
    <div className="flex size-full flex-col items-center justify-center gap-10 p-8">
      <p className="text-sm text-neutral-600 dark:text-white/60">Ga met je muis over de knoppen.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Tooltip content="Boven">
          <button className={knop}>Boven</button>
        </Tooltip>
        <Tooltip content="Onder" side="bottom">
          <button className={knop}>Onder</button>
        </Tooltip>
        <Tooltip content="Links" side="left">
          <button className={knop}>Links</button>
        </Tooltip>
        <Tooltip content="Rechts" side="right">
          <button className={knop}>Rechts</button>
        </Tooltip>
      </div>
    </div>
  );
}
