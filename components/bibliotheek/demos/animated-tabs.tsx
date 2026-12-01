import { AnimatedTabs } from "@/components/bibliotheek/animated-tabs";

const Paneel = ({ titel, tekst, cijfer, label }: { titel: string; tekst: string; cijfer: string; label: string }) => (
  <div className="grid gap-6 rounded-3xl border border-neutral-200 bg-white p-6 sm:grid-cols-[1fr_auto] dark:border-white/10 dark:bg-neutral-950">
    <div>
      <p className="text-lg font-semibold tracking-tight text-neutral-950 dark:text-white">{titel}</p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-600 dark:text-white/60">{tekst}</p>
    </div>
    <div className="rounded-2xl bg-neutral-100 px-5 py-4 text-right dark:bg-white/5">
      <p className="text-3xl font-semibold tracking-tight text-neutral-950 dark:text-white">{cijfer}</p>
      <p className="text-xs text-neutral-500 dark:text-white/50">{label}</p>
    </div>
  </div>
);

export default function AnimatedTabsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <AnimatedTabs
        className="w-full max-w-xl"
        tabs={[
          { id: "design", label: "Design", content: <Paneel titel="Ontwerp dat converteert" tekst="Van wireframe tot pixel-perfect design, gebouwd op wat je bezoekers echt doen." cijfer="+38%" label="meer aanvragen" /> },
          { id: "development", label: "Development", content: <Paneel titel="Razendsnel in Next.js" tekst="Gebouwd op snelheid: elke pagina laadt in een oogwenk, ook op 4G." cijfer="0,9 s" label="laadtijd" /> },
          { id: "seo", label: "SEO", content: <Paneel titel="Gevonden in Google" tekst="Techniek, content en autoriteit: zodat klanten jou vinden, niet de concurrent." cijfer="Top 3" label="op je zoekwoorden" /> },
          { id: "ads", label: "Ads", content: <Paneel titel="Ads die renderen" tekst="Google en Meta Ads met strakke tracking en dagelijkse optimalisatie." cijfer="5,2×" label="ROAS gemiddeld" /> },
        ]}
      />
    </div>
  );
}
