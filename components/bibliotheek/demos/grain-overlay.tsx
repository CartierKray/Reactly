import { GrainOverlay } from "@/components/bibliotheek/grain-overlay";

const VERLOOP = "radial-gradient(circle at 25% 20%, #f472b6, transparent 55%), radial-gradient(circle at 80% 75%, #6366f1, transparent 55%), #1e1b4b";

export default function GrainOverlayDemo() {
  return (
    <div className="flex size-full items-center justify-center gap-4 p-6">
      {[false, true].map((korrel) => (
        <div key={String(korrel)} className="relative grid h-64 w-full max-w-[17rem] place-items-end overflow-hidden rounded-3xl p-5" style={{ background: VERLOOP }}>
          {korrel && <GrainOverlay opacity={0.35} />}
          <p className="relative z-20 text-sm font-semibold text-white">{korrel ? "Met korrel" : "Zonder korrel"}</p>
        </div>
      ))}
    </div>
  );
}
