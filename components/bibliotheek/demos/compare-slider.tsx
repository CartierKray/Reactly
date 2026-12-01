import { CompareSlider } from "@/components/bibliotheek/compare-slider";

/** De oude site: grijs en vol. */
function Oud() {
  return (
    <div className="size-full bg-neutral-200 p-6 text-neutral-500">
      <div className="flex items-center justify-between border-b border-neutral-300 pb-3 text-xs">
        <span className="font-serif text-base text-neutral-600">Bakkerij De Molen</span>
        <span>Home | Over | Producten | Contact</span>
      </div>
      <div className="mt-6 h-28 rounded bg-neutral-300" />
      <p className="mt-4 font-serif text-lg text-neutral-600">Welkom op onze website!</p>
      <div className="mt-3 space-y-2">
        {[90, 80, 85, 60].map((w, i) => (
          <div key={i} className="h-2 rounded bg-neutral-300" style={{ width: `${w}%` }} />
        ))}
      </div>
    </div>
  );
}

/** De nieuwe site: rustig, warm en duidelijk. */
function Nieuw() {
  return (
    <div className="size-full bg-[radial-gradient(120%_90%_at_100%_0%,#fde68a,#fb923c_45%,#9a3412)] p-6 text-white">
      <div className="flex items-center justify-between text-xs">
        <span className="text-base font-semibold tracking-tight">De Molen</span>
        <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur">Bestel online</span>
      </div>
      <p className="mt-12 max-w-xs text-4xl font-semibold leading-tight tracking-tight">Elke ochtend vers, met liefde gebakken.</p>
      <span className="mt-5 inline-block rounded-full bg-white px-4 py-2 text-xs font-semibold text-orange-700">Bekijk het assortiment</span>
    </div>
  );
}

export default function CompareSliderDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6 md:p-10">
      <CompareSlider before={<Oud />} after={<Nieuw />} beforeLabel="Oud" afterLabel="Nieuw" initial={45} className="aspect-[16/10] w-full max-w-2xl shadow-[0_30px_80px_-30px_rgb(0_0_0/0.5)]" />
    </div>
  );
}
