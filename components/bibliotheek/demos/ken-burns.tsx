import { KenBurns } from "@/components/bibliotheek/ken-burns";

const BEELDEN = [
  "radial-gradient(circle at 30% 30%, #fbbf24, transparent 50%), radial-gradient(circle at 70% 70%, #f97316, transparent 55%), #7c2d12",
  "radial-gradient(circle at 70% 30%, #38bdf8, transparent 50%), radial-gradient(circle at 25% 75%, #6366f1, transparent 55%), #1e1b4b",
  "radial-gradient(circle at 40% 60%, #34d399, transparent 50%), radial-gradient(circle at 80% 20%, #14b8a6, transparent 55%), #064e3b",
];

export default function KenBurnsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <KenBurns className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl" interval={4500} slides={BEELDEN.map((b) => <div key={b} className="size-full" style={{ background: b }} />)}>
        <div className="text-center">
          <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Ons verhaal</p>
          <p className="mt-2 text-sm text-white/70">Tien jaar websites die werken.</p>
        </div>
      </KenBurns>
    </div>
  );
}
