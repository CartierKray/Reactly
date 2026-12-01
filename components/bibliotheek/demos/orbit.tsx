import { Bot, Cloud, Code, Cpu, Database, Globe, Lock, Zap } from "lucide-react";

import { Orbit } from "@/components/bibliotheek/orbit";
import { cn } from "@/lib/utils";

function Bol({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-11 place-items-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-[0_8px_20px_-8px_rgb(0_0_0/0.3)] dark:border-white/10 dark:bg-neutral-900 dark:text-white [&>svg]:size-5",
        className,
      )}
    >
      {children}
    </span>
  );
}

export default function OrbitDemo() {
  return (
    <div className="relative flex size-full min-h-[24rem] items-center justify-center overflow-hidden">
      <div className="relative z-10 grid size-20 place-items-center rounded-3xl bg-neutral-950 text-white shadow-[0_20px_50px_-15px_rgb(124_58_237/0.7)] dark:bg-white dark:text-neutral-950">
        <span className="text-3xl font-bold italic">R</span>
      </div>
      <Orbit radius={95} duration={18}>
        <Bol className="text-violet-500">
          <Code />
        </Bol>
        <Bol className="text-sky-500">
          <Database />
        </Bol>
        <Bol className="text-emerald-500">
          <Lock />
        </Bol>
      </Orbit>
      <Orbit radius={165} duration={32} reverse startAngle={20}>
        <Bol>
          <Globe />
        </Bol>
        <Bol>
          <Cloud />
        </Bol>
        <Bol>
          <Cpu />
        </Bol>
        <Bol>
          <Bot />
        </Bol>
        <Bol>
          <Zap />
        </Bol>
      </Orbit>
    </div>
  );
}
