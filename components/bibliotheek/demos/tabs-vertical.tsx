import { TabsVertical } from "@/components/bibliotheek/tabs-vertical";

const paneel = (titel: string, tekst: string, kleur: string) => (
  <div className="rounded-3xl border border-neutral-200 bg-white p-6 dark:border-white/10 dark:bg-neutral-950">
    <div className={`h-28 rounded-2xl bg-gradient-to-br ${kleur}`} />
    <p className="mt-4 text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{titel}</p>
    <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-white/60">{tekst}</p>
  </div>
);

export default function TabsVerticalDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <TabsVertical
        className="w-full max-w-2xl"
        tabs={[
          { label: "Webdesign", description: "Ontwerp dat verkoopt", content: paneel("Webdesign", "Een site die past bij je merk en bezoekers naar de knop leidt.", "from-sky-400 to-indigo-600") },
          { label: "SEO", description: "Gevonden worden", content: paneel("SEO", "Techniek, content en links, zodat klanten jou vinden in Google.", "from-emerald-400 to-teal-600") },
          { label: "Advertenties", description: "Meteen zichtbaar", content: paneel("Advertenties", "Campagnes op Google en social die per euro meer opleveren.", "from-amber-400 to-orange-600") },
        ]}
      />
    </div>
  );
}
