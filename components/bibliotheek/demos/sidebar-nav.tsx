import { BarChart3, Inbox, LayoutDashboard, Settings, Users } from "lucide-react";

import { SidebarNav } from "@/components/bibliotheek/sidebar-nav";

export default function SidebarNavDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="flex h-[24rem] w-full max-w-2xl gap-4">
        <SidebarNav
          items={[
            { label: "Overzicht", icon: <LayoutDashboard /> },
            { label: "Berichten", icon: <Inbox />, badge: 3 },
            { label: "Analyse", icon: <BarChart3 /> },
            { label: "Klanten", icon: <Users />, badge: 12 },
            { label: "Instellingen", icon: <Settings /> },
          ]}
        />
        <div className="hidden flex-1 flex-col gap-4 rounded-3xl border border-dashed border-neutral-200 p-5 sm:flex dark:border-white/10">
          <div className="h-4 w-1/3 rounded-full bg-neutral-100 dark:bg-white/[0.06]" />
          <div className="grid flex-1 grid-cols-2 gap-4">
            <div className="rounded-2xl bg-neutral-100 dark:bg-white/[0.04]" />
            <div className="rounded-2xl bg-neutral-100 dark:bg-white/[0.04]" />
          </div>
        </div>
      </div>
    </div>
  );
}
