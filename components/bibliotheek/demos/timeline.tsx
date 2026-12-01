import { Timeline } from "@/components/bibliotheek/timeline";

export default function TimelineDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="h-[22rem] w-full max-w-lg overflow-y-auto rounded-3xl border border-neutral-200 bg-white px-6 py-8 dark:border-white/10 dark:bg-neutral-950">
        <p className="mb-8 text-xs text-neutral-500 dark:text-white/50">Scroll in dit vak om de tijdlijn te volgen.</p>
        <Timeline
          items={[
            { date: "Week 1", title: "Kennismaking", text: "Doelen, doelgroep en kansen in kaart. Binnen 24 uur een voorstel." },
            { date: "Week 1–2", title: "Strategie & design", text: "Van wireframe en copy tot een pixel-perfect ontwerp." },
            { date: "Week 2–3", title: "Development", text: "Gebouwd in Next.js: snel, veilig en SEO-proof." },
            { date: "Week 4", title: "Livegang", text: "Getest op elk apparaat en live op je eigen domein." },
            { date: "Daarna", title: "Groei", text: "Meten, testen en doorontwikkelen met SEO en ads." },
          ]}
        />
        <div className="h-40" />
      </div>
    </div>
  );
}
