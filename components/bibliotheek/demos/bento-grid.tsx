import { Bot, Gauge, LineChart, ShieldCheck } from "lucide-react";

import { BentoCard, BentoGrid } from "@/components/bibliotheek/bento-grid";

const Staven = () => (
  <div className="absolute inset-x-6 top-6 flex h-28 items-end gap-1.5">
    {[30, 45, 38, 60, 52, 74, 66, 88, 80, 96].map((h, i) => (
      <span key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500/20 to-indigo-500/70" style={{ height: `${h}%` }} />
    ))}
  </div>
);

const Chat = () => (
  <div className="absolute inset-x-5 top-5 space-y-2 text-xs">
    <p className="w-fit rounded-2xl rounded-tl-sm bg-neutral-100 px-3 py-2 text-neutral-700 dark:bg-white/10 dark:text-white/80">Hoe kan ik je helpen?</p>
    <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-sky-500 px-3 py-2 text-white">Plan een demo voor morgen</p>
  </div>
);

const Schild = () => (
  <div className="absolute right-6 top-6 grid size-20 place-items-center rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white shadow-[0_20px_40px_-15px_rgb(16_185_129/0.7)]">
    <ShieldCheck className="size-9" />
  </div>
);

const Lijn = () => (
  <svg viewBox="0 0 300 100" className="absolute inset-x-6 top-6 h-28 w-[calc(100%-3rem)]" preserveAspectRatio="none">
    <path d="M0 80 C40 70 60 40 100 50 S160 20 200 30 S260 10 300 5" fill="none" stroke="#f472b6" strokeWidth="3" strokeLinecap="round" />
    <path d="M0 80 C40 70 60 40 100 50 S160 20 200 30 S260 10 300 5 V100 H0Z" fill="rgb(244 114 182 / 0.15)" />
  </svg>
);

export default function BentoGridDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6 md:p-10">
      <BentoGrid className="w-full max-w-4xl">
        <BentoCard className="md:col-span-2" name="Razendsnel" description="Elke pagina geoptimaliseerd voor snelheid." icon={<Gauge />} background={<Staven />} href="#" cta="Bekijk de cijfers" />
        <BentoCard name="AI-assistent" description="Beantwoordt vragen, dag en nacht." icon={<Bot />} background={<Chat />} href="#" />
        <BentoCard name="Veilig" description="Privacy en beveiliging vanaf dag één." icon={<ShieldCheck />} background={<Schild />} href="#" />
        <BentoCard className="md:col-span-2" name="Groei in beeld" description="Dashboards die laten zien wat werkt." icon={<LineChart />} background={<Lijn />} href="#" cta="Naar het dashboard" />
      </BentoGrid>
    </div>
  );
}
