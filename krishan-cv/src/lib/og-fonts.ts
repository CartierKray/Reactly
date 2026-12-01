import { readFile } from "node:fs/promises";
import { join } from "node:path";

/** Lettertypes voor de gegenereerde afbeeldingen (Satori leest geen woff2). */
export async function ogFonts() {
  const dir = join(process.cwd(), "src/fonts/og");
  const [serif, serifItalic, sans, sansMedium] = await Promise.all([
    readFile(join(dir, "InstrumentSerif-Regular.woff")),
    readFile(join(dir, "InstrumentSerif-Italic.woff")),
    readFile(join(dir, "InterTight-400.woff")),
    readFile(join(dir, "InterTight-500.woff")),
  ]);
  return [
    { name: "Serif", data: serif, weight: 400 as const, style: "normal" as const },
    { name: "Serif", data: serifItalic, weight: 400 as const, style: "italic" as const },
    { name: "Sans", data: sans, weight: 400 as const, style: "normal" as const },
    { name: "Sans", data: sansMedium, weight: 500 as const, style: "normal" as const },
  ];
}
