import { GlassButton } from "@/components/bibliotheek/glass-button";

export default function GlassButtonDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <div className="flex w-full max-w-2xl flex-wrap items-center justify-center gap-4 rounded-3xl bg-[radial-gradient(circle_at_20%_20%,#f472b6,transparent_50%),radial-gradient(circle_at_80%_70%,#6366f1,transparent_55%),radial-gradient(circle_at_50%_100%,#22d3ee,transparent_50%),#1e1b4b] px-6 py-20">
        <GlassButton>Bekijk de showreel</GlassButton>
        <GlassButton>
          Contact
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </GlassButton>
      </div>
    </div>
  );
}
