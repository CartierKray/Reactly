import { Bot, Cloud, Code, Globe, Layers, Lock, Palette, Rocket, Search, ShieldCheck, Workflow, Zap, type LucideIcon } from "lucide-react";

import { Marquee } from "@/components/bibliotheek/marquee";

const BOVEN: [LucideIcon, string][] = [
  [Zap, "Razendsnel"],
  [Search, "SEO-klaar"],
  [ShieldCheck, "Veilig"],
  [Palette, "Eigen huisstijl"],
  [Globe, "Meertalig"],
  [Bot, "AI-chatbot"],
];
const ONDER: [LucideIcon, string][] = [
  [Code, "TypeScript"],
  [Layers, "Componenten"],
  [Rocket, "Snel live"],
  [Lock, "AVG-proof"],
  [Cloud, "Cloud hosting"],
  [Workflow, "Automatisering"],
];

function Pil({ icon: Icon, tekst }: { icon: LucideIcon; tekst: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-3.5 text-sm font-medium text-neutral-800 shadow-[0_10px_24px_-16px_rgb(0_0_0/0.3)] dark:border-white/10 dark:bg-neutral-900 dark:text-white/85">
      <span className="grid size-8 place-items-center rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-300">
        <Icon className="size-4" />
      </span>
      {tekst}
    </div>
  );
}

export default function MarqueeDemo() {
  return (
    <div className="flex size-full flex-col justify-center gap-4 overflow-hidden py-10">
      <Marquee duration={30}>
        {BOVEN.map(([icon, tekst]) => (
          <Pil key={tekst} icon={icon} tekst={tekst} />
        ))}
      </Marquee>
      <Marquee duration={30} reverse>
        {ONDER.map(([icon, tekst]) => (
          <Pil key={tekst} icon={icon} tekst={tekst} />
        ))}
      </Marquee>
    </div>
  );
}
