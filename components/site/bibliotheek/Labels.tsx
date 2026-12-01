import { Lock } from "lucide-react";

import type { Toegang } from "@/lib/bibliotheek";
import { cn } from "@/lib/utils";

/** "Gratis" of "All Access" (met slotje), klein en rustig. */
export function ToegangLabel({ toegang, className }: { toegang: Toegang; className?: string }) {
  return toegang === "gratis" ? (
    <span className={cn("inline-flex shrink-0 items-center rounded-full border border-line bg-surface-sunken px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted", className)}>
      Gratis
    </span>
  ) : (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-page shadow-[0_6px_14px_-8px_rgb(0_0_0/0.6)]",
        className,
      )}
    >
      <Lock className="h-2.5 w-2.5" strokeWidth={2.6} aria-hidden />
      All Access
    </span>
  );
}

export function NieuwLabel({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-[rgb(var(--tone)/0.14)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[color:color-mix(in_srgb,rgb(var(--tone))_75%,black)] dark:text-[rgb(var(--tone))]",
        className,
      )}
    >
      Nieuw
    </span>
  );
}
