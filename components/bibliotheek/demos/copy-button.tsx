import { CopyButton } from "@/components/bibliotheek/copy-button";

export default function CopyButtonDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-md space-y-4">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-neutral-950 py-2 pl-4 pr-2 font-mono text-sm text-white/85 dark:border-white/10">
          <span className="truncate">
            <span className="text-emerald-400">$</span> npm i clsx tailwind-merge
          </span>
          <CopyButton value="npm i clsx tailwind-merge" className="border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white dark:bg-white/5" />
        </div>
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-amber-400/60 bg-amber-50 p-4 dark:bg-amber-400/5">
          <div>
            <p className="text-xs text-amber-700 dark:text-amber-300">Jouw kortingscode</p>
            <p className="mt-0.5 font-mono text-lg font-semibold tracking-wider text-neutral-950 dark:text-white">REACTLY20</p>
          </div>
          <CopyButton value="REACTLY20" label="Kopieer code" />
        </div>
      </div>
    </div>
  );
}
