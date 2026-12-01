"use client";

import * as React from "react";

import { FloatingNavbar } from "@/components/bibliotheek/floating-navbar";

export default function FloatingNavbarDemo() {
  const vak = React.useRef<HTMLDivElement>(null);
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="relative h-[22rem] w-full max-w-3xl overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50 dark:border-white/10 dark:bg-neutral-950">
        <FloatingNavbar
          target={vak}
          className="absolute"
          logo="Reactly"
          items={[
            { label: "Diensten", href: "#diensten" },
            { label: "Werk", href: "#werk" },
            { label: "Prijzen", href: "#prijzen" },
          ]}
          cta={{ label: "Contact", href: "#contact" }}
        />
        <div ref={vak} className="h-full overflow-y-auto px-8 pb-10 pt-24">
          <p className="text-xs text-neutral-500 dark:text-white/50">Scroll naar beneden en weer omhoog.</p>
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="mt-4 h-24 rounded-2xl border border-neutral-200 bg-white dark:border-white/10 dark:bg-neutral-900" />
          ))}
        </div>
      </div>
    </div>
  );
}
