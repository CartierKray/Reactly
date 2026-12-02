import { PricingCard } from "@/components/bibliotheek/pricing-card";

export default function PricingCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8 pt-12">
      <PricingCard className="hidden md:flex" name="Start" price="€ 49" description="Voor wie net begint." features={["Eén pagina", "Hosting en SSL", "Contactformulier"]} />
      <PricingCard featured name="Groei" price="€ 99" description="Voor groeiende bedrijven." features={["Tot tien pagina's", "Blog en SEO-basis", "Maandelijkse rapportage", "Support binnen een dag"]} />
    </div>
  );
}
