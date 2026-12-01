import { Copy, LogOut, Pencil, Share2, Trash2, User } from "lucide-react";

import { DropdownMenu } from "@/components/bibliotheek/dropdown-menu";

export default function DropdownMenuDemo() {
  return (
    <div className="flex size-full items-start justify-center gap-6 p-8 pt-20">
      <DropdownMenu
        trigger="Acties"
        groups={[
          [
            { label: "Bewerken", icon: <Pencil />, shortcut: "⌘E" },
            { label: "Dupliceren", icon: <Copy />, shortcut: "⌘D" },
            { label: "Delen", icon: <Share2 /> },
          ],
          [{ label: "Verwijderen", icon: <Trash2 />, danger: true }],
        ]}
      />
      <DropdownMenu
        align="end"
        trigger={
          <>
            <User className="size-4" />
            Account
          </>
        }
        groups={[[{ label: "Profiel", icon: <User /> }], [{ label: "Uitloggen", icon: <LogOut /> }]]}
      />
    </div>
  );
}
