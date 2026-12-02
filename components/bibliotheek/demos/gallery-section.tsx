import { GallerySection } from "@/components/bibliotheek/gallery-section";

const WERK = [
  { title: "Bakkerij Bos", category: "Webshop", kleur: "from-amber-300 to-orange-600", ratio: "4/5" },
  { title: "Studio Lumen", category: "Branding", kleur: "from-sky-300 to-indigo-600", ratio: "1/1" },
  { title: "Fit & Co", category: "Ads", kleur: "from-pink-300 to-rose-600", ratio: "4/5" },
  { title: "Groen Advies", category: "SEO", kleur: "from-emerald-300 to-teal-600", ratio: "1/1" },
  { title: "Atelier Mar", category: "Webdesign", kleur: "from-violet-300 to-fuchsia-600", ratio: "4/5" },
  { title: "Haven", category: "Branding", kleur: "from-slate-300 to-slate-700", ratio: "1/1" },
];

export default function GallerySectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <GallerySection
        className="max-w-4xl"
        allHref="#werk"
        items={WERK.map((w) => ({ title: w.title, category: w.category, ratio: w.ratio, href: `#${w.title}`, content: <span className={`block size-full bg-gradient-to-br ${w.kleur}`} /> }))}
      />
    </div>
  );
}
