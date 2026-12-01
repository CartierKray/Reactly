"use client";

/**
 * components/site/bibliotheek/Voorbeeld.tsx
 *
 * Het grote voorbeeld bovenaan de pagina van een component, met tabbladen
 * Voorbeeld en Code. Opnieuw afspelen (het voorbeeld start opnieuw) en
 * volledig scherm. De code is die van het voorbeeld; bij All Access alleen
 * met een pas.
 */

import * as React from "react";
import { Code, Eye, Lock, Maximize2, RotateCcw, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import { CodeBlok } from "./CodeBlok";
import { useCode } from "./CodeToegang";
import { DEMOS } from "./demos";
import { GeslotenCode } from "./GeslotenCode";
import { Podium } from "./Podium";

type Tab = "voorbeeld" | "code";

export function Voorbeeld({ slug, titel, toon }: { slug: string; titel: string; toon: string }) {
  const [tab, setTab] = React.useState<Tab>("voorbeeld");
  const [ronde, setRonde] = React.useState(0);
  const podium = React.useRef<HTMLDivElement>(null);
  const { status, code } = useCode();
  const Demo = DEMOS[slug];
  const id = React.useId();

  const volledigScherm = () => {
    const el = podium.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else void el.requestFullscreen?.().catch(() => undefined);
  };

  return (
    <section aria-label={`Voorbeeld van ${titel}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Weergave" className="inline-flex rounded-xl border border-line bg-surface-sunken p-1">
          <TabKnop id={`${id}-v`} paneel={`${id}-pv`} actief={tab === "voorbeeld"} onClick={() => setTab("voorbeeld")} icon={Eye}>
            Voorbeeld
          </TabKnop>
          <TabKnop id={`${id}-c`} paneel={`${id}-pc`} actief={tab === "code"} onClick={() => setTab("code")} icon={Code}>
            Code
            {status !== "open" && <Lock className="h-3 w-3 opacity-60" aria-label="All Access" />}
          </TabKnop>
        </div>
        {tab === "voorbeeld" && (
          <div className="flex items-center gap-1">
            <IconKnop label="Speel opnieuw af" onClick={() => setRonde((r) => r + 1)} icon={RotateCcw} />
            <IconKnop label="Volledig scherm" onClick={volledigScherm} icon={Maximize2} />
          </div>
        )}
      </div>

      <div className="mt-3">
        {tab === "voorbeeld" ? (
          <div role="tabpanel" id={`${id}-pv`} aria-labelledby={`${id}-v`}>
            <Podium
              ref={podium}
              toon={toon}
              className="grid min-h-[24rem] rounded-[1.6rem] border border-line shadow-card md:min-h-[30rem] [&:fullscreen]:rounded-none [&:fullscreen]:border-0"
            >
              {Demo ? <Demo key={ronde} /> : null}
            </Podium>
          </div>
        ) : (
          <div role="tabpanel" id={`${id}-pc`} aria-labelledby={`${id}-c`}>
            {status === "open" && code ? <CodeBlok bestand={code.demo} /> : <GeslotenCode pad={`components/${slug}-demo.tsx`} status={status} />}
          </div>
        )}
      </div>
    </section>
  );
}

function TabKnop({
  id,
  paneel,
  actief,
  onClick,
  icon: Icon,
  children,
}: {
  id: string;
  paneel: string;
  actief: boolean;
  onClick: () => void;
  icon: LucideIcon;
  children: React.ReactNode;
}) {
  return (
    <button
      id={id}
      type="button"
      role="tab"
      aria-selected={actief}
      aria-controls={paneel}
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-300",
        actief ? "bg-surface text-ink shadow-card" : "text-ink-muted hover:text-ink",
      )}
    >
      <Icon className="h-3.5 w-3.5" aria-hidden />
      {children}
    </button>
  );
}

function IconKnop({ label, onClick, icon: Icon }: { label: string; onClick: () => void; icon: LucideIcon }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-xl border border-line bg-surface text-ink-muted shadow-card transition-colors hover:border-line-strong hover:text-ink"
    >
      <Icon className="h-4 w-4" aria-hidden />
    </button>
  );
}
