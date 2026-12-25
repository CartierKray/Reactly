"use client";

/**
 * components/site/bibliotheek/CodeToegang.tsx
 *
 * Wie mag de code van dit component zien? De browser haalt de code op bij
 * /api/bibliotheek/code/[slug], maar alleen als er een pas lijkt te zijn
 * (het open hulpcookie); de server controleert de echte pas.
 */

import * as React from "react";

import { LID_COOKIE } from "@/lib/all-access/aanbod";
import type { CodeBestand, OnderdeelCode } from "@/lib/bibliotheek-bron";

export type CodeStatus = "open" | "laden" | "dicht" | "verlopen";

type Waarde = { status: CodeStatus; code: OnderdeelCode | null; utils: CodeBestand };

const Ctx = React.createContext<Waarde | null>(null);

export function CodeToegangProvider({ slug, utils, children }: { slug: string; utils: CodeBestand; children: React.ReactNode }) {
  const [staat, setStaat] = React.useState<{ status: CodeStatus; code: OnderdeelCode | null }>({ status: "dicht", code: null });

  React.useEffect(() => {
    if (!document.cookie.split("; ").some((c) => c === `${LID_COOKIE}=1`)) return;
    let weg = false;
    setStaat({ status: "laden", code: null });
    fetch(`/api/bibliotheek/code/${slug}`, { cache: "no-store", credentials: "same-origin" })
      .then(async (r) => {
        const d = await r.json().catch(() => null);
        if (weg) return;
        if (r.ok && d?.ok) setStaat({ status: "open", code: { component: d.component, demo: d.demo, css: d.css } });
        else setStaat({ status: d?.status === "verlopen" ? "verlopen" : "dicht", code: null });
      })
      .catch(() => {
        if (!weg) setStaat({ status: "dicht", code: null });
      });
    return () => {
      weg = true;
    };
  }, [slug]);

  return <Ctx.Provider value={{ ...staat, utils }}>{children}</Ctx.Provider>;
}

export function useCode() {
  const waarde = React.useContext(Ctx);
  if (!waarde) throw new Error("useCode hoort binnen CodeToegangProvider");
  return waarde;
}
