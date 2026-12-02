import { PhoneFrame } from "@/components/bibliotheek/phone-frame";

export default function PhoneFrameDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-8 p-6">
      <PhoneFrame className="w-56" statusBar="light">
        <div className="min-h-full bg-gradient-to-b from-indigo-600 to-violet-700 px-5 pb-10 pt-14 text-white">
          <p className="text-xs font-medium uppercase tracking-widest text-white/70">Goedemorgen</p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">Je omzet groeit</p>
          <div className="mt-5 rounded-2xl bg-white/15 p-4 backdrop-blur">
            <p className="text-xs text-white/70">Deze maand</p>
            <p className="text-3xl font-semibold tabular-nums">€ 12.480</p>
            <p className="mt-1 text-xs text-emerald-300">+18% t.o.v. vorige maand</p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="h-24 rounded-2xl bg-white/10" />
            <div className="h-24 rounded-2xl bg-white/10" />
          </div>
          <div className="mt-3 h-32 rounded-2xl bg-white/10" />
        </div>
      </PhoneFrame>
      <PhoneFrame className="hidden w-56 sm:block">
        <div className="min-h-full bg-[#fdf8f1] px-5 pb-10 pt-14">
          <p className="text-xl font-semibold tracking-tight text-neutral-900">Bakkerij Bos</p>
          <div className="mt-4 h-36 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500" />
          <p className="mt-4 text-sm font-semibold text-neutral-900">Zuurdesem waldkorn</p>
          <p className="text-sm text-neutral-500">€ 4,25</p>
          <span className="mt-4 block h-10 rounded-xl bg-neutral-900" />
        </div>
      </PhoneFrame>
    </div>
  );
}
