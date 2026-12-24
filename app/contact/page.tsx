import type { Metadata } from "next";

import AllAccessVragen from "@/components/site/AllAccessVragen";
import { ButtonLink } from "@/components/site/Button";
import ContactSection from "@/components/site/ContactSection";
import PageHero from "@/components/site/PageHero";
import { SITE } from "@/lib/site";
import { paginaMeta } from "@/lib/seo";

export const metadata: Metadata = paginaMeta({
  titel: "Contact",
  beschrijving: "Een vraag over een component, je abonnement of een samenwerking? Mail, bel of WhatsApp met Reactly. We reageren binnen één werkdag.",
  pad: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={{ src: "/images/ams.webp", position: "object-[50%_60%]" }}
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title={
          <>
            Stel je <span className="text-gradient">vraag</span>
          </>
        }
        lede="Over een component, je abonnement of een samenwerking. We reageren binnen één werkdag."
        actions={
          <>
            <ButtonLink href={SITE.phone.href} size="lg">
              Bel {SITE.phone.display}
            </ButtonLink>
            <ButtonLink href={SITE.whatsapp.href} variant="outline" size="lg">
              WhatsApp ons
            </ButtonLink>
          </>
        }
      />
      <ContactSection heading={false} className="pt-16 md:pt-20" />
      <AllAccessVragen className="pt-0 md:pt-0" />
    </>
  );
}
