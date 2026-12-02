import { Code2, MessageCircle, PenTool, Rocket } from "lucide-react";

import { ProcessSection } from "@/components/bibliotheek/process-section";

export default function ProcessSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <ProcessSection
        className="max-w-5xl"
        steps={[
          { title: "Kennismaken", text: "We bespreken je doelen, klanten en wat er nu niet werkt.", icon: <MessageCircle />, duration: "Dag 1" },
          { title: "Ontwerp", text: "Je ziet de eerste schermen en geeft feedback tot het klopt.", icon: <PenTool />, duration: "Week 1" },
          { title: "Bouw", text: "Snel, netjes en getest op elk scherm en elke browser.", icon: <Code2 />, duration: "Week 2-3" },
          { title: "Livegang", text: "Samen live, met uitleg en een maand gratis nazorg.", icon: <Rocket />, duration: "Week 4" },
        ]}
      />
    </div>
  );
}
