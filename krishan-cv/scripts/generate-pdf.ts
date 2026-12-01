/**
 * scripts/generate-pdf.ts — genereert public/downloads/Krishan_Ramdin_CV.pdf
 *
 *   npm run cv:pdf            PDF maken (en controleren)
 *   npm run cv:preview        alleen de HTML wegschrijven naar .cv-build/
 *
 * Optioneel: CV_SITE_URL=https://jouw-project.vercel.app npm run cv:pdf
 * zet het adres van de online CV in de kop van de PDF.
 *
 * Vereist Chromium voor Playwright. Lokaal eenmalig:
 *   npx playwright install chromium
 *
 * Controles (het script faalt als er iets mis is):
 *   - precies twee pagina's;
 *   - geen inhoud die buiten een pagina valt (geen afgekapte secties);
 *   - de lettertypes zijn echt geladen.
 */

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { chromium } from "playwright";
import { PDFDocument } from "pdf-lib";

import { pdfOptions, person, skills } from "../src/data/cv";
import { renderCvHtml } from "../src/pdf/template";

const root = join(__dirname, "..");
const fontsDir = join(root, "src/fonts");
const outDir = join(root, "public/downloads");
const buildDir = join(root, ".cv-build");

async function b64(file: string) {
  return (await readFile(join(fontsDir, file))).toString("base64");
}

async function main() {
  const htmlOnly = process.argv.includes("--html-only");
  const siteUrl = process.env.CV_SITE_URL?.replace(/\/+$/, "");

  const html = renderCvHtml(
    {
      sans: await b64("InterTight-Variable.woff2"),
      serif: await b64("InstrumentSerif-Regular.woff2"),
      serifItalic: await b64("InstrumentSerif-Italic.woff2"),
    },
    { siteUrl },
  );

  await mkdir(buildDir, { recursive: true });
  await writeFile(join(buildDir, "cv.html"), html);
  if (htmlOnly) {
    console.log(`HTML geschreven naar ${join(buildDir, "cv.html")}`);
    return;
  }

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);

    // Lettertypes geladen?
    const fontsOk = await page.evaluate(
      () => document.fonts.check('12px "Inter Tight"') && document.fonts.check('12px "Instrument Serif"'),
    );
    if (!fontsOk) throw new Error("Lettertypes zijn niet geladen.");

    // Overloop per pagina: inhoud die niet past wordt anders stil afgekapt.
    const overflow = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>(".page .content")).map((el, i) => ({
        page: i + 1,
        over: el.scrollHeight - el.clientHeight,
        free: (() => {
          const last = el.lastElementChild as HTMLElement | null;
          if (!last) return 0;
          return el.getBoundingClientRect().bottom - last.getBoundingClientRect().bottom;
        })(),
      })),
    );
    for (const o of overflow) {
      const mm = (px: number) => ((px * 25.4) / 96).toFixed(1);
      console.log(`Pagina ${o.page}: ${o.over > 0 ? `OVERLOOP ${mm(o.over)} mm` : `vrije ruimte onderaan ${mm(o.free)} mm`}`);
      if (o.over > 0) throw new Error(`Pagina ${o.page} loopt ${mm(o.over)} mm over. Pas de inhoud of spacing aan.`);
    }

    const pdf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });

    // Metadata (titel, auteur, trefwoorden) voor recruiters en ATS-systemen.
    const doc = await PDFDocument.load(pdf);
    if (doc.getPageCount() !== 2) throw new Error(`Verwacht 2 pagina's, kreeg ${doc.getPageCount()}.`);
    doc.setTitle(`CV ${person.name}`);
    doc.setAuthor(person.name);
    doc.setSubject(person.positioning.join(" | "));
    doc.setKeywords([person.name, ...person.positioning, ...skills.flatMap((s) => s.items)]);
    doc.setCreator(`${person.name} — online CV`);
    doc.setProducer("Next.js + Playwright");
    doc.setLanguage("nl-NL");
    const bytes = await doc.save();

    await mkdir(outDir, { recursive: true });
    const out = join(outDir, pdfOptions.fileName);
    await writeFile(out, bytes);
    console.log(`PDF geschreven: ${out} (${(bytes.length / 1024).toFixed(0)} kB, ${doc.getPageCount()} pagina's)`);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
