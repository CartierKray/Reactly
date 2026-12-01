/**
 * src/pdf/template.ts
 *
 * Bouwt de HTML voor het PDF-CV uit dezelfde bron als de website
 * (src/data/cv.ts). Twee vaste A4-pagina's:
 *   1. kop, profiel, ondernemerschap en de volledige werkervaring;
 *   2. expertise, projecten, opleidingen, cursus, talen en aanvullende info.
 *
 * Alles is echte, selecteerbare tekst in een logische leesvolgorde, zodat
 * ATS-systemen het CV goed kunnen uitlezen.
 */

import {
  additionalTools,
  company,
  courses,
  education,
  experience,
  formatPeriod,
  formatDuration,
  languages,
  pdfOptions,
  person,
  projects,
  skills,
  ventures,
} from "../data/cv";

export type PdfFonts = {
  sans: string; // base64 woff2 (variabel)
  serif: string;
  serifItalic: string;
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const bullets = (items: readonly string[]) =>
  items.length ? `<ul class="bullets">${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : "";

function css(f: PdfFonts) {
  return /* css */ `
@font-face { font-family: "Inter Tight"; src: url(data:font/woff2;base64,${f.sans}) format("woff2"); font-weight: 100 900; font-style: normal; }
@font-face { font-family: "Instrument Serif"; src: url(data:font/woff2;base64,${f.serif}) format("woff2"); font-weight: 400; font-style: normal; }
@font-face { font-family: "Instrument Serif"; src: url(data:font/woff2;base64,${f.serifItalic}) format("woff2"); font-weight: 400; font-style: italic; }

@page { size: A4; margin: 0; }
:root {
  --ink: #121415;
  --text: #2a2e31;
  --muted: #5a6066;
  --line: #dcdad4;
  --accent: #0b7a70;
  --accent-soft: #e6f2f0;
  --paper: #f6f4ef;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { background: #fff; }
body {
  font-family: "Inter Tight", "Helvetica Neue", Arial, sans-serif;
  font-size: 8.9pt;
  line-height: 1.36;
  color: var(--text);
  -webkit-print-color-adjust: exact;
  print-color-adjust: exact;
  font-feature-settings: "ss01", "cv11";
}
.page {
  width: 210mm;
  height: 297mm;
  overflow: hidden;
  position: relative;
  break-after: page;
  display: flex;
  flex-direction: column;
}
.page:last-child { break-after: auto; }
.content { flex: 1; padding: 10mm 14mm 0; display: flex; flex-direction: column; overflow: hidden; }
.foot {
  display: flex; justify-content: space-between; align-items: center;
  margin: 0 14mm; padding: 2.6mm 0 6mm; border-top: 0.6pt solid var(--line);
  font-size: 7.4pt; color: var(--muted); letter-spacing: 0.04em;
}
.foot b { color: var(--ink); font-weight: 600; }

/* Kop */
.head { display: grid; grid-template-columns: 1fr auto; gap: 8mm; align-items: end; padding-bottom: 4.6mm; border-bottom: 1.4pt solid var(--ink); }
.eyebrow { font-size: 7.2pt; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; color: var(--accent); }
h1 { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 36pt; line-height: 0.95; letter-spacing: -0.015em; color: var(--ink); margin-top: 2.2mm; }
h1 em { color: var(--accent); }
.positioning { margin-top: 2.6mm; font-size: 7.4pt; font-weight: 600; letter-spacing: 0.03em; white-space: nowrap; text-transform: uppercase; color: var(--ink); }
.positioning span + span::before { content: "|"; margin: 0 1.8mm; color: #b8b5ad; font-weight: 400; }
.contact { list-style: none; text-align: right; font-size: 8.6pt; line-height: 1.6; color: var(--text); }
.contact li span { color: var(--muted); font-size: 7.2pt; letter-spacing: 0.03em; text-transform: uppercase; margin-right: 2mm; }

/* Secties */
section { margin-top: 4.5mm; }
h2 {
  display: flex; align-items: center; gap: 3mm;
  font-size: 7.6pt; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; color: var(--ink);
  margin-bottom: 2.8mm;
}
h2::after { content: ""; flex: 1; height: 0.6pt; background: var(--line); }
h2 .n { color: var(--accent); }
.profile { font-size: 9.4pt; line-height: 1.48; color: var(--ink); }

/* Rijen met datumkolom */
.row { display: grid; grid-template-columns: 31mm 1fr; gap: 5mm; }
.row + .row { margin-top: 2.9mm; }
.when { font-size: 8.4pt; font-weight: 600; color: var(--accent); font-variant-numeric: tabular-nums; line-height: 1.45; }
.when small { display: block; font-weight: 400; color: var(--muted); font-size: 7.6pt; }
.role { font-size: 9.6pt; font-weight: 600; color: var(--ink); line-height: 1.3; }
.org { color: var(--muted); font-size: 8.8pt; margin-top: 0.4mm; }
.org b { color: var(--ink); font-weight: 500; }
.bullets { list-style: none; margin-top: 1.1mm; }
.bullets li { position: relative; padding-left: 3.6mm; }
.bullets li + li { margin-top: 0.2mm; }
.bullets li::before { content: "–"; position: absolute; left: 0; color: var(--accent); }

/* Ondernemerschap */
.venture-box { background: var(--paper); border-radius: 2.2mm; padding: 3.6mm 4.2mm; }
.badge { display: inline-block; font-size: 6.8pt; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; color: #fff; background: var(--accent); border-radius: 10mm; padding: 0.5mm 2.2mm; margin-left: 2mm; vertical-align: 1pt; }
.ventures { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; margin-top: 2.8mm; padding-top: 2.8mm; border-top: 0.6pt solid var(--line); }
.venture h3 { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 15pt; line-height: 1; color: var(--ink); }
.venture .tag { font-size: 7pt; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; color: var(--accent); margin-top: 1.2mm; }
.venture p { margin-top: 1.4mm; font-size: 8.6pt; color: var(--text); }

/* Pagina 2 */
.p2head { display: flex; justify-content: space-between; align-items: baseline; padding-bottom: 3.4mm; border-bottom: 1.4pt solid var(--ink); }
.p2head .name { font-family: "Instrument Serif", Georgia, serif; font-size: 20pt; line-height: 1; color: var(--ink); }
.p2head .name em { color: var(--accent); }
.skills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; }
.skill h3 { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 14.5pt; color: var(--ink); line-height: 1.05; }
.skill .lead { font-size: 7.8pt; color: var(--muted); margin-top: 0.6mm; }
.skill ul { list-style: none; margin-top: 2.4mm; padding-top: 2.4mm; border-top: 0.6pt solid var(--line); display: flex; flex-wrap: wrap; gap: 1.4mm; }
.skill li { padding: 0.7mm 2.2mm; border: 0.6pt solid #cfccc4; border-radius: 10mm; font-size: 8.2pt; color: var(--ink); line-height: 1.3; }
.also { margin-top: 3mm; font-size: 8.4pt; color: var(--muted); }
.also b { color: var(--ink); font-weight: 600; }
.projects { display: grid; grid-template-columns: 1fr 1fr; gap: 5mm; }
.project { border: 0.6pt solid var(--line); border-radius: 2.2mm; padding: 3.6mm 4.2mm; }
.project .type { font-size: 7pt; font-weight: 600; letter-spacing: 0.03em; text-transform: uppercase; color: var(--accent); }
.project h3 { font-family: "Instrument Serif", Georgia, serif; font-weight: 400; font-size: 15pt; line-height: 1.05; color: var(--ink); margin-top: 1.4mm; }
.project p { margin-top: 1.6mm; font-size: 8.6pt; }
.project .bullets { font-size: 8.4pt; }
.stack { margin-top: 2.2mm; font-size: 7.8pt; color: var(--muted); }
.stack b { color: var(--ink); font-weight: 600; }
.edu .role { font-size: 9.6pt; }
.extras { display: grid; grid-template-columns: repeat(3, 1fr); gap: 5mm; }
.extras h3 { font-size: 7pt; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; color: var(--muted); margin-bottom: 1.4mm; }
.extras p { font-size: 9pt; color: var(--ink); }
a { color: inherit; text-decoration: none; }
`;
}

export function renderCvHtml(fonts: PdfFonts, opts: { siteUrl?: string } = {}): string {
  const own = experience.filter((e) => e.ownCompany);
  const jobs = experience.filter((e) => !e.ownCompany);
  const cp = own[0];
  const reactly = ventures.find((v) => v.id === "reactly");
  const lastName = person.name.split(" ").slice(1).join(" ");

  const contact = [
    `<li><span>E-mail</span><a href="mailto:${esc(person.email)}">${esc(person.email)}</a></li>`,
    pdfOptions.showPhone ? `<li><span>Telefoon</span><a href="tel:${person.phone.e164}">${esc(person.phone.display)}</a></li>` : "",
    `<li><span>Locatie</span>${esc(person.location)}</li>`,
    person.linkedin ? `<li><span>LinkedIn</span><a href="${esc(person.linkedin)}">${esc(person.linkedin.replace(/^https?:\/\/(www\.)?/, ""))}</a></li>` : "",
    opts.siteUrl ? `<li><span>Portfolio</span><a href="${esc(opts.siteUrl)}">${esc(opts.siteUrl.replace(/^https?:\/\//, ""))}</a></li>` : "",
  ].join("");

  const jobRow = (j: (typeof experience)[number]) => `
    <div class="row">
      <div class="when">${esc(formatPeriod(j.period))}<small>${esc(formatDuration(j.period))}</small></div>
      <div>
        <div class="role">${esc(j.role)}</div>
        <div class="org"><b>${esc(j.organization)}</b> · ${esc(j.location)}</div>
        ${bullets(j.highlights)}
      </div>
    </div>`;

  const page1 = `
  <div class="page">
    <div class="content">
      <header class="head">
        <div>
          <div class="eyebrow">Curriculum Vitae</div>
          <h1>${esc(person.firstName)} <em>${esc(lastName)}</em></h1>
          <div class="positioning">${person.positioning.map((p) => `<span>${esc(p)}</span>`).join("")}</div>
        </div>
        <ul class="contact">${contact}</ul>
      </header>

      <section>
        <h2><span class="n">01</span>Profiel</h2>
        <p class="profile">${esc(person.profile)}</p>
      </section>

      <section>
        <h2><span class="n">02</span>Ondernemerschap</h2>
        <div class="venture-box">
          <div class="row">
            <div class="when">${esc(formatPeriod(cp.period))}<small>${esc(formatDuration(cp.period))}</small></div>
            <div>
              <div class="role">${esc(company.name)}<span class="badge">Eigen onderneming</span></div>
              <div class="org"><b>${esc(cp.role)}</b> · ${esc(cp.location)}</div>
              ${bullets(cp.highlights)}
            </div>
          </div>
          <div class="ventures">
            ${ventures
              .map(
                (v) => `
              <div class="venture">
                <h3>${esc(v.name)}</h3>
                <div class="tag">${esc(v.tagline)}</div>
                <p>${esc(v.services.join(" · "))}</p>
              </div>`,
              )
              .join("")}
          </div>
        </div>
      </section>

      <section>
        <h2><span class="n">03</span>Werkervaring</h2>
        ${jobs.map(jobRow).join("")}
      </section>
    </div>
    <footer class="foot"><span><b>${esc(person.name)}</b> · Curriculum Vitae</span><span>1 / 2</span></footer>
  </div>`;

  const page2 = `
  <div class="page">
    <div class="content">
      <header class="p2head">
        <div class="name">${esc(person.firstName)} <em>${esc(lastName)}</em></div>
        <div class="eyebrow">${person.positioning.map(esc).join(" · ")}</div>
      </header>

      <section>
        <h2><span class="n">04</span>Expertise</h2>
        <div class="skills">
          ${skills
            .map(
              (g) => `
            <div class="skill">
              <h3>${esc(g.title)}</h3>
              <div class="lead">${esc(g.lead)}</div>
              <ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
            </div>`,
            )
            .join("")}
        </div>
        <p class="also"><b>Ook ervaring met:</b> ${esc(additionalTools.join(", "))}</p>
      </section>

      <section>
        <h2><span class="n">05</span>Projecten</h2>
        <div class="projects">
          ${projects
            .map(
              (p) => `
            <div class="project">
              <div class="type">${esc(p.type)}</div>
              <h3>${esc(p.name)}</h3>
              <p>${esc(p.summary)}</p>
              ${bullets(p.features)}
              <div class="stack"><b>Stack:</b> ${esc(p.stack.join(", "))}</div>
            </div>`,
            )
            .join("")}
        </div>
      </section>

      <section class="edu">
        <h2><span class="n">06</span>Opleidingen</h2>
        ${education
          .map(
            (e) => `
          <div class="row">
            <div class="when">${esc(e.years)}</div>
            <div>
              <div class="role">${esc(e.title)}</div>
              <div class="org"><b>${esc(e.institution)}</b> · ${esc(e.location)}</div>
              ${e.note ? `<div class="org">${esc(e.note)}</div>` : ""}
            </div>
          </div>`,
          )
          .join("")}
      </section>

      <section class="edu">
        <h2><span class="n">07</span>Cursus</h2>
        ${courses
          .map(
            (c) => `
          <div class="row">
            <div class="when">${esc(c.date)}</div>
            <div>
              <div class="role">${esc(c.title)}</div>
              <div class="org"><b>${esc(c.institution)}</b></div>
              <p style="margin-top:1.2mm">${esc(c.summary)}</p>
            </div>
          </div>`,
          )
          .join("")}
      </section>

      <section>
        <h2><span class="n">08</span>Aanvullend</h2>
        <div class="extras">
          <div><h3>Talen</h3><p>${esc(languages.join(", "))}</p></div>
          <div><h3>Rijbewijs</h3><p>${esc(person.driversLicense)}</p></div>
          <div><h3>Nationaliteit</h3><p>${esc(person.nationality)}</p></div>
        </div>
      </section>
    </div>
    <footer class="foot"><span><b>${esc(person.name)}</b> · ${esc(person.email)}${
      reactly?.url ? ` · ${esc(reactly.domain ?? "")}` : ""
    }</span><span>2 / 2</span></footer>
  </div>`;

  return `<!doctype html>
<html lang="nl">
<head>
<meta charset="utf-8">
<title>CV ${esc(person.name)} — ${esc(person.positioning.join(" | "))}</title>
<style>${css(fonts)}</style>
</head>
<body>${page1}${page2}</body>
</html>`;
}
