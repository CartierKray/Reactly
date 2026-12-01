import { TestimonialCard } from "@/components/bibliotheek/testimonial-card";

export default function TestimonialCardDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-5 p-8">
      <TestimonialCard
        className="w-80"
        quote="Binnen drie weken stond onze nieuwe site live. Sindsdien komen er elke week nieuwe aanvragen binnen."
        name="Sanne de Vries"
        role="Eigenaar"
        company="Studio Lumen"
      />
      <TestimonialCard
        className="hidden w-80 md:flex"
        quote="Heldere afspraken, een vaste prijs en een team dat meedenkt. Precies wat we zochten."
        name="Daan Bakker"
        role="Marketing"
        company="Fit & Co"
      />
    </div>
  );
}
