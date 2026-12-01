import { Bot, Gauge, PenTool, Search, ShieldCheck } from "lucide-react";

import { FeatureGrid } from "@/components/bibliotheek/feature-grid";

export default function FeatureGridDemo() {
  return (
    <FeatureGrid
      className="size-full"
      eyebrow="Waarom Reactly"
      title="Alles wat een goede website nodig heeft"
      features={[
        { icon: <PenTool />, title: "Design op maat", description: "Geen templates: elk scherm ontworpen voor jouw merk en jouw klanten, van wireframe tot pixel-perfect." },
        { icon: <Gauge />, title: "Razendsnel", description: "Gebouwd op Core Web Vitals." },
        { icon: <Search />, title: "Vindbaar", description: "Techniek die Google snapt." },
        { icon: <Bot />, title: "Met AI", description: "Een chatbot die leads binnenhaalt." },
        { icon: <ShieldCheck />, title: "Veilig", description: "Hosting en updates geregeld." },
      ]}
    />
  );
}
