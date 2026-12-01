# Krishan Ramdin — online CV & premium PDF

Persoonlijke website en PDF-CV van Krishan Ramdin. Eén contentbron voedt beide.

- **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS v4**, **Motion**, **Lucide**
- Volledig statisch: geen backend, geen betaalde API's, geen eigen domein nodig
- PDF wordt gegenereerd uit dezelfde data met Playwright (Chromium)

## Structuur

```
src/data/cv.ts          ← DE contentbron (persoon, ervaring, opleiding, skills, projecten)
src/components/         ← secties van de website
src/app/                ← layout, SEO, OG-afbeelding, icoon, sitemap, robots
src/pdf/template.ts     ← HTML-opmaak van het PDF-CV
scripts/generate-pdf.ts ← maakt public/downloads/Krishan_Ramdin_CV.pdf
src/fonts/              ← Inter Tight + Instrument Serif (SIL OFL), voor site én PDF
```

## Lokaal draaien

```bash
cd krishan-cv
npm install
npm run dev            # http://localhost:3000
npm run build          # productiebuild (incl. lint + typecheck)
```

## Inhoud aanpassen + PDF opnieuw genereren

1. Pas `src/data/cv.ts` aan (nooit losse teksten in componenten).
2. Genereer de PDF:

```bash
npx playwright install chromium   # eenmalig
npm run cv:pdf
# optioneel: zet het adres van je online CV in de PDF-kop
CV_SITE_URL=https://krishan-ramdin.vercel.app npm run cv:pdf
```

Het script controleert automatisch dat het CV precies **2 pagina's** is en dat er
**niets buiten een pagina valt**; zo niet, dan stopt het met een melding.
Commit daarna `public/downloads/Krishan_Ramdin_CV.pdf`.

### Foto toevoegen
Zet de foto in `public/images/` (bijv. `krishan-ramdin.jpg`, staand, min. 1200 px hoog)
en vul in `src/data/cv.ts` in: `photo: "/images/krishan-ramdin.jpg"`.
Zonder foto toont de hero een typografisch portret (monogram).

### LinkedIn toevoegen
Vul `linkedin: "https://www.linkedin.com/in/…"` in. De knop verschijnt dan
automatisch op de website en in de PDF.

## Gratis publiceren op Vercel (.vercel.app)

Deze app staat in de submap `krishan-cv/` van de Reactly-repository. De Reactly-site
blijft daardoor ongemoeid; je maakt er een **apart** Vercel-project voor.

1. Ga naar <https://vercel.com/new> en log in met GitHub (Hobby-plan is gratis).
2. Kies **Import** bij de repository `cartierkray/reactly`.
3. Zet **Root Directory** op `krishan-cv` (knop *Edit*). Framework: Next.js (automatisch).
4. Geef het project een naam, bijvoorbeeld `krishan-ramdin` → adres wordt
   `https://krishan-ramdin.vercel.app` (als die naam vrij is).
5. Klik **Deploy**. Geen environment variables nodig.

Optioneel: zet `NEXT_PUBLIC_SITE_URL` op je uiteindelijke adres voor canonical-URL's,
sitemap en Open Graph. Zonder deze variabele gebruikt de site automatisch het
productie-adres dat Vercel meegeeft.

Daarna publiceert elke push naar de gekozen productiebranch automatisch.

### Alternatief: Vercel CLI
```bash
cd krishan-cv
npx vercel        # eerste keer: project koppelen
npx vercel --prod
```
