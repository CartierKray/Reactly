import { BarChartCard } from "@/components/bibliotheek/bar-chart-card";

export default function BarChartCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <BarChartCard
        title="Aanvragen per maand"
        value="312"
        delta={24}
        data={[
          { label: "jul", value: 142 },
          { label: "aug", value: 168 },
          { label: "sep", value: 191 },
          { label: "okt", value: 224 },
          { label: "nov", value: 260 },
          { label: "dec", value: 312 },
        ]}
      />
      <BarChartCard
        className="hidden md:block"
        title="Bezoekers per dag"
        value="4.820"
        delta={8.5}
        color="#10b981"
        data={[
          { label: "ma", value: 620 },
          { label: "di", value: 710 },
          { label: "wo", value: 980 },
          { label: "do", value: 760 },
          { label: "vr", value: 690 },
          { label: "za", value: 540 },
          { label: "zo", value: 520 },
        ]}
      />
    </div>
  );
}
