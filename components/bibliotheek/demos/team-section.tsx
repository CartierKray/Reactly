import { Linkedin, Mail } from "lucide-react";

import { TeamSection } from "@/components/bibliotheek/team-section";

const links = (naam: string) => [
  { label: "LinkedIn", href: `#linkedin-${naam}`, icon: <Linkedin /> },
  { label: "Mail", href: `#mail-${naam}`, icon: <Mail /> },
];

export default function TeamSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <TeamSection
        className="max-w-4xl"
        intro="Ontwerpers, developers en marketeers die samen één doel hebben: jouw site laten werken."
        members={[
          { name: "Sanne de Vries", role: "Design lead", color: "#8b5cf6", links: links("sanne") },
          { name: "Daan Bakker", role: "Developer", color: "#0ea5e9", links: links("daan") },
          { name: "Lotte Jansen", role: "SEO-specialist", color: "#10b981", links: links("lotte") },
          { name: "Milan de Boer", role: "Ads & data", color: "#f59e0b", links: links("milan") },
        ]}
      />
    </div>
  );
}
