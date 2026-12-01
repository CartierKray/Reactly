import { Gauge, Search, ShieldCheck } from "lucide-react";

import { FeatureCard } from "@/components/bibliotheek/feature-card";

export default function FeatureCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
        <FeatureCard icon={<Gauge />} title="Razendsnel" description="Gebouwd op Core Web Vitals: groen in elke test." color="#6366f1" />
        <FeatureCard icon={<Search />} title="Vindbaar" description="Techniek en content die Google begrijpt." color="#0ea5e9" />
        <FeatureCard icon={<ShieldCheck />} title="Veilig" description="Hosting, updates en back-ups geregeld." color="#10b981" />
      </div>
    </div>
  );
}
