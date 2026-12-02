import { Carousel } from "@/components/bibliotheek/carousel";

const DIAS = [
  { titel: "Bakkerij Bos", wat: "Webshop met afhalen", kleur: "from-amber-400 to-orange-600" },
  { titel: "Studio Lumen", wat: "Merk en website", kleur: "from-sky-400 to-indigo-600" },
  { titel: "Fit & Co", wat: "Campagnes en landingspagina's", kleur: "from-pink-400 to-rose-600" },
  { titel: "Groen Advies", wat: "SEO en content", kleur: "from-emerald-400 to-teal-600" },
  { titel: "Atelier Mar", wat: "Portfolio op maat", kleur: "from-violet-400 to-fuchsia-600" },
];

export default function CarouselDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <Carousel className="max-w-2xl" slideWidth="70%" autoplay={3500}>
        {DIAS.map((d) => (
          <div key={d.titel} className={`flex h-52 flex-col justify-end rounded-3xl bg-gradient-to-br p-6 text-white ${d.kleur}`}>
            <p className="text-xs font-medium uppercase tracking-widest text-white/75">{d.wat}</p>
            <p className="mt-1 text-2xl font-semibold tracking-tight">{d.titel}</p>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
