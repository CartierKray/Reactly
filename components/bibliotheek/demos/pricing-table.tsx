import { PricingTable } from "@/components/bibliotheek/pricing-table";

export default function PricingTableDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <PricingTable
        className="max-w-4xl"
        tiers={[
          { name: "Starter", description: "Voor je eerste stappen", monthly: 19, yearly: 190, features: ["1 project", "Basis-componenten", "Support per mail"], cta: "Kies Starter" },
          { name: "Pro", description: "Voor groeiende teams", monthly: 49, yearly: 490, features: ["Onbeperkt projecten", "Alle componenten", "Nieuwe componenten", "Voorrang bij support"], cta: "Kies Pro", featured: true },
          { name: "Team", description: "Voor bureaus", monthly: 129, yearly: 1290, features: ["Tot 10 leden", "Gedeelde favorieten", "Factuur per kwartaal"], cta: "Kies Team" },
        ]}
      />
    </div>
  );
}
