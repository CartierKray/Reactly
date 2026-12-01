import "./globals.css";

import type { Metadata, Viewport } from "next";

import { MotionProvider } from "@/components/MotionProvider";
import { education, experience, person, skills } from "@/data/cv";
import { instrumentSerif, interTight } from "@/lib/fonts";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${person.name}` },
  description: SITE.description,
  applicationName: person.name,
  authors: [{ name: person.name, url: SITE.url }],
  creator: person.name,
  keywords: [
    "Krishan Ramdin",
    "full-stack developer Amsterdam",
    "Next.js developer",
    "AI-assisted development",
    "accountmanager",
    "business development",
    "Capital Performance",
    "Reactly",
    "BeterLease",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    locale: SITE.locale,
    url: SITE.url,
    siteName: person.name,
    title: SITE.title,
    description: SITE.description,
    firstName: "Krishan",
    lastName: "Ramdin",
  },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#0a0b0c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

function personJsonLd() {
  const current = experience.find((e) => e.period.end === "heden");
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE.url}/#person`,
    name: person.name,
    url: SITE.url,
    email: `mailto:${person.email}`,
    jobTitle: person.positioning.join(" · "),
    description: SITE.description,
    address: { "@type": "PostalAddress", addressLocality: person.city, addressCountry: "NL" },
    worksFor: current ? { "@type": "Organization", name: current.organization } : undefined,
    alumniOf: education.map((e) => ({ "@type": "EducationalOrganization", name: e.institution })),
    knowsAbout: skills.flatMap((g) => g.items),
    knowsLanguage: ["nl", "en"],
    sameAs: [person.linkedin, "https://www.reactly.nl"].filter(Boolean),
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl" className={`${interTight.variable} ${instrumentSerif.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // Statische JSON uit src/data/cv.ts, geen invoer van bezoekers.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
        <a
          href="#inhoud"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-ink"
        >
          Direct naar de inhoud
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
