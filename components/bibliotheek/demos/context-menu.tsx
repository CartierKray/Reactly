"use client";

import { Copy, Download, Pencil, Share2, Trash2 } from "lucide-react";

import { ContextMenu } from "@/components/bibliotheek/context-menu";

export default function ContextMenuDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <ContextMenu
        className="grid h-56 w-full max-w-md cursor-context-menu place-items-center rounded-3xl border-2 border-dashed border-neutral-300 text-sm text-neutral-500 dark:border-white/15 dark:text-white/50"
        items={[
          { label: "Bewerken", icon: <Pencil />, shortcut: "⌘E" },
          { label: "Dupliceren", icon: <Copy />, shortcut: "⌘D" },
          { label: "Delen", icon: <Share2 /> },
          { label: "Downloaden", icon: <Download /> },
          "separator",
          { label: "Verwijderen", icon: <Trash2 />, danger: true },
        ]}
      >
        Klik met de rechtermuisknop in dit vlak
      </ContextMenu>
    </div>
  );
}
