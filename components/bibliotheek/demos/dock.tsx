import { Calendar, Camera, Folder, Home, Mail, MessageCircle, Music, Settings, type LucideIcon } from "lucide-react";

import { Dock, DockItem } from "@/components/bibliotheek/dock";
import { cn } from "@/lib/utils";

type App = { label: string; icon: LucideIcon; kleur: string; open?: boolean };

/** Gekleurde app-iconen; in licht en donker hetzelfde. */
const APPS: App[] = [
  { label: "Start", icon: Home, kleur: "from-sky-400 to-blue-600 dark:from-sky-400 dark:to-blue-600", open: true },
  { label: "Mail", icon: Mail, kleur: "from-cyan-400 to-sky-600 dark:from-cyan-400 dark:to-sky-600", open: true },
  { label: "Berichten", icon: MessageCircle, kleur: "from-emerald-400 to-green-600 dark:from-emerald-400 dark:to-green-600" },
  { label: "Agenda", icon: Calendar, kleur: "from-rose-400 to-red-600 dark:from-rose-400 dark:to-red-600" },
  { label: "Muziek", icon: Music, kleur: "from-pink-400 to-fuchsia-600 dark:from-pink-400 dark:to-fuchsia-600" },
  { label: "Foto's", icon: Camera, kleur: "from-amber-300 to-orange-500 dark:from-amber-300 dark:to-orange-500" },
];
const MAPPEN: App[] = [
  { label: "Bestanden", icon: Folder, kleur: "from-blue-400 to-indigo-600 dark:from-blue-400 dark:to-indigo-600" },
  { label: "Instellingen", icon: Settings, kleur: "from-neutral-400 to-neutral-600 dark:from-neutral-500 dark:to-neutral-700" },
];

function Icoon({ app }: { app: App }) {
  return (
    <DockItem label={app.label} active={app.open} className={cn("border-transparent text-white dark:border-transparent dark:text-white", app.kleur)}>
      <app.icon />
    </DockItem>
  );
}

export default function DockDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-end gap-6 bg-[radial-gradient(90%_70%_at_50%_0%,rgb(99_102_241/0.18),transparent),radial-gradient(60%_60%_at_100%_100%,rgb(236_72_153/0.14),transparent)] p-8 pb-12">
      <p className="text-sm text-neutral-500 dark:text-white/50">Beweeg je muis over het dock</p>
      <Dock>
        {APPS.map((app) => (
          <Icoon key={app.label} app={app} />
        ))}
        <span aria-hidden className="mx-1 h-10 w-px self-center bg-neutral-300 dark:bg-white/15" />
        {MAPPEN.map((app) => (
          <Icoon key={app.label} app={app} />
        ))}
      </Dock>
    </div>
  );
}
