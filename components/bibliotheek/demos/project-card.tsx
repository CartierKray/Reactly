import { ProjectCard } from "@/components/bibliotheek/project-card";

export default function ProjectCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <ProjectCard title="Nieuwe webshop" client="Bakkerij Bos" progress={72} status="Bouw" tasks={[18, 25]} due="Live op 12 dec" team={["Sanne de Vries", "Daan Bakker", "Lotte Jansen"]} color="#f59e0b" />
      <ProjectCard
        className="hidden md:block"
        title="SEO-traject"
        client="Groen Advies"
        progress={40}
        status="Content"
        tasks={[6, 15]}
        due="Klaar in januari"
        team={["Noor Visser", "Daan Bakker", "Sanne de Vries", "Milan de Boer", "Eva Smit"]}
        color="#10b981"
      />
    </div>
  );
}
