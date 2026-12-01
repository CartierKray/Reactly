import { FocusCards } from "@/components/bibliotheek/focus-cards";

export default function FocusCardsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <FocusCards
        className="w-full max-w-4xl"
        cards={[
          { title: "Villa Noord", meta: "Vastgoed", gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)" },
          { title: "Bakkerij Bos", meta: "Webshop", gradient: "linear-gradient(135deg,#f59e0b,#ef4444)" },
          { title: "Studio Lumen", meta: "Branding", gradient: "linear-gradient(135deg,#10b981,#14b8a6)" },
          { title: "Fit & Co", meta: "Ads", gradient: "linear-gradient(135deg,#ec4899,#8b5cf6)" },
          { title: "Atelier Mar", meta: "Webdesign", gradient: "linear-gradient(135deg,#6366f1,#0f172a)" },
          { title: "Groen Advies", meta: "SEO", gradient: "linear-gradient(135deg,#22c55e,#0ea5e9)" },
        ]}
      />
    </div>
  );
}
