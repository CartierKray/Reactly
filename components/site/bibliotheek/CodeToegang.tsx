"use client";

/**
 * components/site/bibliotheek/CodeToegang.tsx
 *
 * Wie mag de code van dit component zien? Gratis componenten krijgen hun
 * code mee in de pagina. Bij All Access haalt de browser de code op bij
 * /api/bibliotheek/code/[slug], maar alleen als er een pas lijkt te zijn
 * (het open hulpcookie); de server controleert de echte pas.
 */

import * as React from "react";

import { LID_COOKIE } from "@/lib/all-access/aanbod";
import type { Toegang } from "@/lib/bibliotheek";
import type { CodeBestand, OnderdeelCode } from "@/lib/bibliotheek-bron";

export type CodeStatus = "open" | "laden" | "dicht" | "verlopen";

type Waarde = { status: CodeStatus; code: OnderdeelCode | null; utils: CodeBestand; toegang: Toegang };

const Ctx = React.createContext<Waarde | null>(null);

export function CodeToegangProvider({
  slug,
  toegang,
  vrij,
  utils,
  children,
}: {
  slug: string;
  toegang: Toegang;
  /** De code van een gratis component; null bij All Access. */
  vrij: OnderdeelCode | null;
  utils: CodeBestand;
  children: React.ReactNode;
}) {
  const [staat, setStaat] = React.useState<{ status: CodeStatus; code: OnderdeelCode | null }>(
    vrij ? { status: "open", code: vrij } : { status: "dicht", code: null },
  );

  React.useEffect(() => {
    if (vrij) return;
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
  }, [slug, vrij]);

  return <Ctx.Provider value={{ ...staat, utils, toegang }}>{children}</Ctx.Provider>;
}

export function useCode() {
  const waarde = React.useContext(Ctx);
  if (!waarde) throw new Error("useCode hoort binnen CodeToegangProvider");
  return waarde;
}
