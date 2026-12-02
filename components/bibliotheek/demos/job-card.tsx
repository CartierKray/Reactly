import { JobCard } from "@/components/bibliotheek/job-card";

export default function JobCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <JobCard
        company="Reactly"
        title="Medior Next.js developer"
        location="Rotterdam"
        hours="32-40 uur"
        salary="€ 3.800 - € 5.200"
        posted="3 dagen geleden"
        description="Bouw snelle, mooie websites voor ondernemers, in een klein team dat kwaliteit boven alles zet."
        color="#0a0a0a"
      />
    </div>
  );
}
