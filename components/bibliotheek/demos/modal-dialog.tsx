"use client";

import * as React from "react";

import { ModalDialog } from "@/components/bibliotheek/modal-dialog";

export default function ModalDialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-4 overflow-hidden p-8 [transform:translateZ(0)]">
      <p className="text-sm text-neutral-600 dark:text-white/60">Open het venster en sluit met Esc of een klik ernaast.</p>
      <button onClick={() => setOpen(true)} className="h-11 rounded-full bg-neutral-950 px-6 text-sm font-medium text-white dark:bg-white dark:text-neutral-950">
        Abonnement opzeggen
      </button>
      <ModalDialog
        open={open}
        onOpenChange={setOpen}
        title="Weet je het zeker?"
        description="Je houdt toegang tot het einde van je periode. Daarna sluit de code van de premium componenten."
        footer={
          <>
            <button onClick={() => setOpen(false)} className="h-10 rounded-full border border-neutral-200 px-4 text-sm font-medium text-neutral-800 dark:border-white/15 dark:text-white/85">
              Annuleren
            </button>
            <button onClick={() => setOpen(false)} className="h-10 rounded-full bg-red-600 px-4 text-sm font-medium text-white">
              Ja, zeg op
            </button>
          </>
        }
      />
    </div>
  );
}
