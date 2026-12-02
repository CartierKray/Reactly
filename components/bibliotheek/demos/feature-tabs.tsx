import { BarChart3, Bell, LayoutDashboard } from "lucide-react";

import { FeatureTabs } from "@/components/bibliotheek/feature-tabs";

const beeld = (kleur: string, tekst: string) => <div className={`grid size-full place-items-center bg-gradient-to-br text-2xl font-semibold text-white ${kleur}`}>{tekst}</div>;

export default function FeatureTabsDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <FeatureTabs
        className="max-w-5xl"
        autoplay={4500}
        features={[
          { title: "Eén overzicht", text: "Al je aanvragen en klanten op één plek, altijd actueel.", icon: <LayoutDashboard />, visual: beeld("from-sky-400 to-indigo-600", "Overzicht") },
          { title: "Slimme meldingen", text: "Een seintje zodra er een nieuwe aanvraag of betaling binnenkomt.", icon: <Bell />, visual: beeld("from-violet-400 to-fuchsia-600", "Meldingen") },
          { title: "Heldere cijfers", text: "Zie per week wat je site, ads en SEO opleveren.", icon: <BarChart3 />, visual: beeld("from-emerald-400 to-teal-600", "Rapportage") },
        ]}
      />
    </div>
  );
}
