import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CodeBlok, CodeRegel } from "@/components/site/bibliotheek/CodeBlok";
import { BibliotheekShell } from "@/components/site/bibliotheek/Shell";
import { markeer, utilsBestand } from "@/lib/bibliotheek-bron";
import { paginaMeta } from "@/lib/seo";

export const metadata: Metadata = paginaMeta({
  titel: "Installatie van de componenten",
  beschrijving: "Zo zet je je project klaar voor de componenten van Reactly: React, Tailwind CSS v4 en één kleine helper.",
  pad: "/componenten/installatie",
});

const DARK = `@import "tailwindcss";

/* Donkere modus met een class op <html> (bijvoorbeeld via next-themes). */
@custom-variant dark (&:where(.dark, .dark *));
`;

function Stap({ n, titel, children }: { n: number; titel: string; children: React.ReactNode }) {
  return (
    <li className="relative pl-12">
      <span aria-hidden className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-line-strong bg-surface text-[12px] font-semibold text-ink shadow-card">
        {n}
      </span>
      <h2 className="pt-1 text-[16px] font-semibold tracking-[-0.01em] text-ink">{titel}</h2>
      <div className="mt-3 space-y-4 text-[13.5px] leading-relaxed text-ink-muted">{children}</div>
    </li>
  );
}

export default async function InstallatiePagina() {
  const [utils, darkHtml] = await Promise.all([utilsBestand(), markeer(DARK, "css")]);

  return (
    <BibliotheekShell huidig="Installatie">
      <nav aria-label="Kruimelpad" className="enter">
        <ol className="flex items-center gap-2 text-[12px] text-ink-subtle">
          <li>
            <Link href="/componenten" className="transition-colors hover:text-ink">
              Componenten
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-ink">
            Installatie
          </li>
        </ol>
      </nav>
      <header className="enter mt-6 max-w-2xl" style={{ ["--i" as string]: 1 }}>
        <h1 className="text-[2.3rem] font-semibold leading-[1.03] tracking-[-0.035em] text-ink md:text-[3.2rem]">Installatie</h1>
        <p className="mt-4 text-[14.5px] leading-relaxed text-ink-muted">
          De componenten zijn gewone React-bestanden met Tailwind CSS v4. Geen eigen pakket, geen vendor lock-in: je kopieert de code naar je
          project en hij is van jou. Zo zet je alles klaar.
        </p>
      </header>

      <ol className="enter relative mt-12 max-w-3xl space-y-12 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-px before:bg-gradient-to-b before:from-line-strong before:via-line before:to-transparent" style={{ ["--i" as string]: 2 }}>
        <Stap n={1} titel="Een React-project met Tailwind CSS v4">
          <p>
            Werkt met React 18 of nieuwer. Begin je net, dan is een nieuw Next.js-project de snelste route: Tailwind CSS v4 zit er standaard in.
          </p>
          <CodeRegel code="npx create-next-app@latest mijn-site">
            <span className="text-[#ffc799]">npx</span> create-next-app@latest <span className="text-[#99ffe4]">mijn-site</span>
          </CodeRegel>
        </Stap>
        <Stap n={2} titel="Installeer de helpers">
          <p>Elke component gebruikt de cn-helper, die klassen netjes samenvoegt.</p>
          <CodeRegel code="npm install clsx tailwind-merge">
            <span className="text-[#ffc799]">npm</span> install <span className="text-[#99ffe4]">clsx tailwind-merge</span>
          </CodeRegel>
        </Stap>
        <Stap n={3} titel="Voeg de cn-helper toe">
          <p>
            Sla op als <code className="font-mono text-[12.5px] text-ink">lib/utils.ts</code>. Gebruik je shadcn/ui, dan staat hij er al.
          </p>
          <CodeBlok bestand={utils} inklapbaar={false} />
        </Stap>
        <Stap n={4} titel="Licht en donker (optioneel)">
          <p>
            De componenten hebben een lichte en een donkere stand via <code className="font-mono text-[12.5px] text-ink">dark:</code>. Schakel je
            het thema met een class, zet dan dit in je globals.css.
          </p>
          <CodeBlok bestand={{ pad: "app/globals.css", taal: "css", code: DARK, html: darkHtml }} inklapbaar={false} />
        </Stap>
        <Stap n={5} titel="Kies een component">
          <p>
            Elke component heeft een eigen pagina met een live voorbeeld, de code om te kopiëren en de props. Heeft hij een animatie nodig, dan
            staat de CSS er gewoon bij.
          </p>
          <Link href="/componenten" className="btn btn-primary btn-sm group">
            Naar de componenten
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </Stap>
      </ol>
    </BibliotheekShell>
  );
}
