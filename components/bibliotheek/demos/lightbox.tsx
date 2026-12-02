import { Lightbox } from "@/components/bibliotheek/lightbox";

const BEELDEN = [
  { kleur: "from-amber-300 to-orange-600", caption: "Bakkerij Bos: de nieuwe webshop" },
  { kleur: "from-sky-300 to-indigo-600", caption: "Studio Lumen: portfolio" },
  { kleur: "from-pink-300 to-rose-600", caption: "Fit & Co: campagnepagina" },
  { kleur: "from-emerald-300 to-teal-600", caption: "Groen Advies: blog" },
  { kleur: "from-violet-300 to-fuchsia-600", caption: "Atelier Mar: homepage" },
  { kleur: "from-slate-300 to-slate-700", caption: "Haven: huisstijl" },
];

export default function LightboxDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <Lightbox className="w-full max-w-lg" items={BEELDEN.map((b) => ({ caption: b.caption, content: <div className={`size-full bg-gradient-to-br ${b.kleur}`} /> }))} />
    </div>
  );
}
