import { NumberTicker } from "@/components/bibliotheek/number-ticker";

const CIJFERS = [
  { value: 128400, label: "Bezoekers deze maand" },
  { value: 4.8, decimals: 1, suffix: "%", label: "Conversie" },
  { value: 86250, prefix: "€ ", label: "Omzet" },
];

export default function NumberTickerDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="grid w-full max-w-3xl gap-px overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-200 sm:grid-cols-3 dark:border-white/10 dark:bg-white/10">
        {CIJFERS.map((c) => (
          <div key={c.label} className="bg-white px-6 py-8 dark:bg-neutral-950">
            <p className="text-sm text-neutral-500 dark:text-white/55">{c.label}</p>
            <NumberTicker
              value={c.value}
              decimals={c.decimals}
              prefix={c.prefix}
              suffix={c.suffix}
              className="mt-2 text-3xl font-semibold tracking-tight text-neutral-950 md:text-4xl dark:text-white"
            />
            <p className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              ↑ ten opzichte van vorige maand
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
