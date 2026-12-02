import { ThemeToggle } from "@/components/bibliotheek/theme-toggle";

export default function ThemeToggleDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-8 p-8">
      <ThemeToggle />
      <div className="flex w-64 items-center justify-between rounded-2xl border border-neutral-200 bg-white p-3 pl-4 dark:border-white/10 dark:bg-neutral-950">
        <div>
          <p className="text-sm font-medium text-neutral-950 dark:text-white">Donkere modus</p>
          <p className="text-xs text-neutral-500 dark:text-white/50">Alleen in deze demo</p>
        </div>
        <ThemeToggle defaultDark />
      </div>
    </div>
  );
}
