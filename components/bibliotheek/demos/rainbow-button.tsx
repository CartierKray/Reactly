import { RainbowButton } from "@/components/bibliotheek/rainbow-button";

export default function RainbowButtonDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-6 p-8">
      <RainbowButton>Start gratis</RainbowButton>
      <RainbowButton>
        Bekijk de componenten
        <svg viewBox="0 0 16 16" className="size-4" aria-hidden>
          <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </RainbowButton>
    </div>
  );
}
