import { BigMarquee } from "@/components/bibliotheek/big-marquee";

export default function BigMarqueeDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-6 overflow-hidden py-8">
      <BigMarquee className="w-full text-neutral-950 dark:text-white" items={["Webdesign", "Development", "SEO", "Google Ads", "Branding"]} duration={26} />
    </div>
  );
}
