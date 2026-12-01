import { CreditCard, FileText, LayoutDashboard, Mail, Moon, Plus, Settings, Users } from "lucide-react";

import { CommandPalette } from "@/components/bibliotheek/command-palette";

export default function CommandPaletteDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <CommandPalette
        inline
        groups={[
          {
            heading: "Snel naar",
            items: [
              { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard />, shortcut: "G D" },
              { id: "klanten", label: "Klanten", icon: <Users />, shortcut: "G K", keywords: ["crm", "leads"] },
              { id: "facturen", label: "Facturen", icon: <CreditCard />, shortcut: "G F" },
            ],
          },
          {
            heading: "Acties",
            items: [
              { id: "nieuw", label: "Nieuw project", icon: <Plus />, shortcut: "⌘N" },
              { id: "offerte", label: "Offerte maken", icon: <FileText />, keywords: ["voorstel"] },
              { id: "mail", label: "Mail versturen", icon: <Mail /> },
              { id: "thema", label: "Donker thema", icon: <Moon />, keywords: ["dark", "licht"] },
              { id: "instellingen", label: "Instellingen", icon: <Settings />, shortcut: "⌘," },
            ],
          },
        ]}
      />
    </div>
  );
}
