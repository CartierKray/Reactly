"use client";

import * as React from "react";
import { Bell, BellOff, Moon, Sun } from "lucide-react";

import { ToggleSwitch } from "@/components/bibliotheek/toggle-switch";

export default function ToggleSwitchDemo() {
  const [jaarlijks, setJaarlijks] = React.useState(true);
  return (
    <div className="flex size-full items-center justify-center p-8">
      <div className="w-full max-w-sm divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-white px-6 dark:divide-white/10 dark:border-white/10 dark:bg-neutral-950">
        <div className="flex items-center justify-between py-5">
          <div>
            <p className="text-sm font-medium text-neutral-950 dark:text-white">Jaarlijks betalen</p>
            <p className="text-xs text-neutral-500 dark:text-white/50">{jaarlijks ? "Je bespaart 17%" : "Maandelijks opzegbaar"}</p>
          </div>
          <ToggleSwitch checked={jaarlijks} onCheckedChange={setJaarlijks} label="Jaarlijks betalen" />
        </div>
        <div className="flex items-center justify-between py-5">
          <p className="text-sm font-medium text-neutral-950 dark:text-white">Meldingen</p>
          <ToggleSwitch defaultChecked label="Meldingen" color="#6366f1" icons={[<BellOff key="uit" />, <Bell key="aan" />]} />
        </div>
        <div className="flex items-center justify-between py-5">
          <p className="text-sm font-medium text-neutral-950 dark:text-white">Donkere modus</p>
          <ToggleSwitch size="lg" label="Donkere modus" color="#0f172a" icons={[<Sun key="uit" />, <Moon key="aan" />]} />
        </div>
      </div>
    </div>
  );
}
