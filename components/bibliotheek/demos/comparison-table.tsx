import { ComparisonTable } from "@/components/bibliotheek/comparison-table";

export default function ComparisonTableDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <ComparisonTable
        className="max-w-4xl"
        plans={[
          { name: "Start", price: "€ 499", period: "eenmalig" },
          { name: "Groei", price: "€ 1.499", period: "eenmalig", highlighted: true },
          { name: "Pro", price: "€ 2.999", period: "eenmalig" },
        ]}
        features={[
          {
            group: "Website",
            rows: [
              { feature: "Aantal pagina's", values: ["1", "Tot 10", "Onbeperkt"] },
              { feature: "Eigen ontwerp", values: [true, true, true] },
              { feature: "Blog", values: [false, true, true] },
              { feature: "Webshop", values: [false, false, true] },
            ],
          },
          {
            group: "Groei",
            rows: [
              { feature: "SEO-basis", values: [true, true, true] },
              { feature: "Google Analytics", values: [false, true, true] },
              { feature: "Maandelijkse rapportage", values: [false, false, true] },
            ],
          },
        ]}
      />
    </div>
  );
}
