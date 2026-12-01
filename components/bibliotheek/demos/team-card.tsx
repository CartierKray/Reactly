import { Github, Linkedin, Mail } from "lucide-react";

import { TeamCard } from "@/components/bibliotheek/team-card";

export default function TeamCardDemo() {
  const links = [
    { label: "LinkedIn", href: "#linkedin", icon: <Linkedin className="size-4" /> },
    { label: "GitHub", href: "#github", icon: <Github className="size-4" /> },
    { label: "Mail", href: "#mail", icon: <Mail className="size-4" /> },
  ];
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <TeamCard name="Sanne de Vries" role="Design lead" bio="Maakt van merken interfaces die je wilt aanraken." color="#f59e0b" links={links} className="w-64" />
      <TeamCard name="Daan Bakker" role="Next.js developer" bio="Bouwt sites die laden voordat je knippert." color="#6366f1" links={links} className="w-64" />
    </div>
  );
}
