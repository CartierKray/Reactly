import { AvatarStack } from "@/components/bibliotheek/avatar-stack";

const MENSEN = ["Sanne de Vries", "Daan Bakker", "Lotte Jansen", "Milan Visser", "Emma Smit", "Noah Mulder", "Julia Bos", "Finn de Graaf", "Sara Peters"].map((name) => ({ name }));

export default function AvatarStackDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 p-8 text-center">
      <div className="flex flex-col items-center gap-4 rounded-3xl border border-neutral-200 bg-white px-10 py-8 dark:border-white/10 dark:bg-neutral-950">
        <AvatarStack people={MENSEN} max={6} size={48} />
        <div>
          <p className="text-sm font-semibold text-neutral-950 dark:text-white">Je hele team in één oogopslag</p>
          <p className="mt-1 text-xs text-neutral-500 dark:text-white/50">Ga met je muis over de avatars.</p>
        </div>
        <button className="h-10 rounded-full bg-neutral-950 px-5 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">Nodig iemand uit</button>
      </div>
    </div>
  );
}
