import { GlowButton } from "@/components/bibliotheek/glow-button";

export default function GlowButtonDemo() {
  return (
    <div className="flex size-full flex-col items-center justify-center gap-8 bg-neutral-950 p-8 text-center">
      <p className="max-w-sm text-sm text-white/60">Een neongloed die bij hover opbloeit.</p>
      <div className="flex flex-wrap justify-center gap-6">
        <GlowButton>Word lid</GlowButton>
        <GlowButton color="#0ea5e9">Download de app</GlowButton>
        <GlowButton color="#f43f5e">Live bekijken</GlowButton>
      </div>
    </div>
  );
}
