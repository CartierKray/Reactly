import { Marquee3D } from "@/components/bibliotheek/marquee-3d";

const KLEUREN = ["from-sky-400 to-indigo-600", "from-violet-400 to-fuchsia-600", "from-amber-300 to-orange-600", "from-emerald-400 to-teal-600", "from-pink-400 to-rose-600", "from-slate-400 to-slate-700"];
const NAMEN = ["Bakkerij Bos", "Studio Lumen", "Fit & Co", "Groen Advies", "Atelier Mar", "Haven", "Vela", "Noord", "Kade", "Lumen", "Studio K", "Bos & Co"];

export default function Marquee3DDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <Marquee3D
        className="h-[22rem] w-full max-w-2xl rounded-3xl bg-neutral-950"
        items={NAMEN.map((naam, i) => (
          <div key={naam} className={`flex h-32 items-end rounded-2xl bg-gradient-to-br p-3 text-sm font-semibold text-white ${KLEUREN[i % KLEUREN.length]}`}>
            {naam}
          </div>
        ))}
      />
    </div>
  );
}
