import { CaseStudySection } from "@/components/bibliotheek/case-study-section";

export default function CaseStudySectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <CaseStudySection
        className="max-w-5xl"
        client="Bakkerij Bos"
        industry="Horeca"
        title="Van folder naar webshop: online omzet verdubbeld in drie maanden"
        challenge="Bestellingen kwamen binnen via telefoon en WhatsApp. Druk, foutgevoelig en 's avonds onbereikbaar."
        solution="Een webshop met afhaalmomenten, iDEAL en een simpel beheer voor het team in de winkel."
        results={[
          { value: "2×", label: "online omzet" },
          { value: "-70%", label: "telefoontjes" },
          { value: "4,9", label: "klantscore" },
        ]}
        quote={{ text: "Klanten bestellen nu 's avonds en halen 's ochtends op. Het scheelt ons uren per week.", name: "Marieke Bos", role: "eigenaar" }}
        href="#case"
        color="#ea580c"
        visual={<div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,#fcd34d,transparent_55%),radial-gradient(circle_at_70%_75%,#f97316,transparent_55%),#7c2d12]" />}
      />
    </div>
  );
}
