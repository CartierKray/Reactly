"use client";

import { NewsletterSection } from "@/components/bibliotheek/newsletter-section";

export default function NewsletterSectionDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <NewsletterSection
        className="w-full max-w-2xl"
        title="Elke maand één tip voor meer klanten"
        subtitle="Over webdesign, SEO en ads. Kort, praktisch en zonder spam."
        onSubscribe={() => new Promise((r) => setTimeout(r, 900))}
      />
    </div>
  );
}
