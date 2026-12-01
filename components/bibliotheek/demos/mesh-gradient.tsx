import { MeshGradient } from "@/components/bibliotheek/mesh-gradient";

export default function MeshGradientDemo() {
  return (
    <div className="flex size-full min-h-[24rem] items-center justify-center bg-white p-6 dark:bg-neutral-950">
      <MeshGradient className="flex size-full min-h-[22rem] items-center justify-center rounded-3xl px-6">
        <div className="max-w-md rounded-3xl border border-white/20 bg-white/10 p-8 text-center text-white shadow-2xl backdrop-blur-xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-white/70">Reactly Studio</p>
          <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">Kleur die leeft</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/75">Vier vlekken licht die traag door elkaar drijven, met een vleugje filmkorrel.</p>
          <button className="mt-6 h-10 rounded-full bg-white px-5 text-sm font-medium text-neutral-950">Ontdek meer</button>
        </div>
      </MeshGradient>
    </div>
  );
}
