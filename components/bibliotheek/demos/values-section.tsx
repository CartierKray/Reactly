import { Eye, Handshake, Rocket, Sparkles } from "lucide-react";

import { ValuesSection } from "@/components/bibliotheek/values-section";

export default function ValuesSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <ValuesSection
        className="max-w-5xl"
        intro="Geen gedoe, geen vage termen. Zo werken we elke dag, aan elk project."
        values={[
          { title: "Eerlijk", text: "Een vaste prijs en duidelijke afspraken, vooraf.", icon: <Handshake />, color: "#10b981" },
          { title: "Snel", text: "Live in weken, niet in maanden.", icon: <Rocket />, color: "#6366f1" },
          { title: "Zorgvuldig", text: "Elk detail getest, op elk scherm.", icon: <Eye />, color: "#f59e0b" },
          { title: "Met lef", text: "Ontwerp dat opvalt en blijft hangen.", icon: <Sparkles />, color: "#ec4899" },
        ]}
      />
    </div>
  );
}
