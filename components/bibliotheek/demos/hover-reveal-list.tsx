import { HoverRevealList } from "@/components/bibliotheek/hover-reveal-list";

export default function HoverRevealListDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <HoverRevealList
        className="w-full max-w-2xl"
        items={[
          { title: "Villa Noord", meta: "Webdesign · 2026", color: "linear-gradient(135deg,#0ea5e9,#6366f1)" },
          { title: "Bakkerij Bos", meta: "Webshop · 2026", color: "linear-gradient(135deg,#f59e0b,#ef4444)" },
          { title: "Studio Lumen", meta: "Branding · 2025", color: "linear-gradient(135deg,#10b981,#14b8a6)" },
          { title: "Fit & Co", meta: "Google Ads · 2025", color: "linear-gradient(135deg,#ec4899,#8b5cf6)" },
        ]}
      />
    </div>
  );
}
