"use client";

import * as React from "react";

import { MenuToggle } from "@/components/bibliotheek/menu-toggle";

export default function MenuToggleDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="flex size-full items-start justify-center p-8 pt-16">
      <div className="w-full max-w-sm overflow-hidden rounded-3xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-950">
        <div className="flex items-center justify-between px-5 py-3">
          <span className="text-lg font-bold italic text-neutral-950 dark:text-white">Reactly</span>
          <MenuToggle open={open} onChange={setOpen} />
        </div>
        <div className={`grid transition-[grid-template-rows] duration-500 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <nav className="overflow-hidden">
            <ul className="space-y-1 px-5 pb-5 text-lg font-medium text-neutral-950 dark:text-white">
              {["Diensten", "Componenten", "Prijzen", "Contact"].map((l) => (
                <li key={l} className="border-t border-neutral-100 py-2.5 dark:border-white/[0.06]">
                  {l}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </div>
  );
}
