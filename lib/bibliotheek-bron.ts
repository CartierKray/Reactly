/**
 * lib/bibliotheek-bron.ts  (alleen server)
 *
 * Leest de broncode van een bibliotheekcomponent (component, demo en CSS) en
 * kleurt die in met Shiki. Voor de gratis componenten gebeurt dat bij het
 * bouwen (de pagina is statisch); voor All Access per verzoek, in
 * /api/bibliotheek/code/[slug], pas nadat de pas is gecontroleerd. Zo staat
 * betaalde code nooit in de HTML van de pagina.
 */

import fs from "node:fs/promises";
import path from "node:path";

import { createHighlighterCore, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

import type { Onderdeel } from "./bibliotheek";

export type Taal = "tsx" | "css";
export type CodeBestand = { pad: string; taal: Taal; code: string; html: string };
export type OnderdeelCode = { component: CodeBestand; demo: CodeBestand; css: CodeBestand | null };

const MAP = path.join(process.cwd(), "components", "bibliotheek");

let markeerder: Promise<HighlighterCore> | null = null;

function laadMarkeerder() {
  markeerder ??= createHighlighterCore({
    themes: [import("shiki/themes/vesper.mjs")],
    langs: [import("shiki/langs/tsx.mjs"), import("shiki/langs/css.mjs")],
    engine: createJavaScriptRegexEngine(),
  });
  return markeerder;
}

export async function markeer(code: string, taal: Taal): Promise<string> {
  const m = await laadMarkeerder();
  // Zonder de laatste regelovergang: anders staat er een leeg regelnummer onderaan.
  return m.codeToHtml(code.trimEnd(), { lang: taal, theme: "vesper" });
}

/** Paden zoals in een eigen project: components/ui in plaats van components/bibliotheek. */
function voorGebruiker(code: string) {
  return code.replaceAll("@/components/bibliotheek/", "@/components/ui/").trimEnd() + "\n";
}

async function bestand(pad: string, toonPad: string, taal: Taal): Promise<CodeBestand> {
  const code = voorGebruiker(await fs.readFile(path.join(MAP, pad), "utf8"));
  return { pad: toonPad, taal, code, html: await markeer(code, taal) };
}

export async function leesOnderdeel(o: Onderdeel): Promise<OnderdeelCode> {
  const [component, demo, css] = await Promise.all([
    bestand(o.bestand, `components/ui/${o.bestand}`, "tsx"),
    bestand(path.join("demos", o.bestand), `components/${o.slug}-demo.tsx`, "tsx"),
    o.css ? bestand(o.css, "app/globals.css", "css") : Promise.resolve(null),
  ]);
  return { component, demo, css };
}

const UTILS = `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

/** De cn-helper: voor iedereen, ook bij All Access-componenten. */
export async function utilsBestand(): Promise<CodeBestand> {
  return { pad: "lib/utils.ts", taal: "tsx", code: UTILS, html: await markeer(UTILS, "tsx") };
}
