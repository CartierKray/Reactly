import { TestimonialsSection } from "@/components/bibliotheek/testimonials-section";

export default function TestimonialsSectionDemo() {
  return (
    <div className="flex size-full items-start justify-center overflow-y-auto p-8">
      <TestimonialsSection
        className="max-w-5xl"
        items={[
          {
            quote: "Binnen drie weken stond onze webshop live. Sindsdien bestellen klanten 's avonds en halen ze 's ochtends op. De online omzet is verdubbeld.",
            name: "Marieke Bos",
            role: "Eigenaar",
            company: "Bakkerij Bos",
            featured: true,
          },
          { quote: "Eindelijk een bureau dat snapt dat een mooie site ook moet verkopen.", name: "Thijs van Dam", role: "Oprichter", company: "Fit & Co" },
          { quote: "Heldere afspraken, vaste prijs en altijd snel antwoord. Precies wat we zochten.", name: "Noor Visser", company: "Groen Advies" },
          { quote: "Onze aanvragen stegen met 64% na de nieuwe site. De investering was binnen twee maanden terugverdiend.", name: "Jesse de Wit", role: "Directeur", company: "Studio Lumen" },
          { quote: "Ze denken mee over teksten, beelden en SEO. Dat merk je aan alles.", name: "Eva Smit", company: "Atelier Mar" },
        ]}
      />
    </div>
  );
}
