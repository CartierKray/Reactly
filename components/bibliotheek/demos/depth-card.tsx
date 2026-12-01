import { DepthCard } from "@/components/bibliotheek/depth-card";

export default function DepthCardDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <DepthCard
        className="h-80 w-full max-w-md"
        layers={[
          { depth: 0.2, content: <div className="size-full bg-[radial-gradient(circle_at_30%_20%,#818cf8,transparent_50%),radial-gradient(circle_at_80%_70%,#ec4899,transparent_45%),#0b0b12]" /> },
          {
            depth: 0.6,
            className: "grid place-items-center",
            content: <div className="size-40 rounded-full bg-gradient-to-br from-amber-300 to-rose-500 opacity-90 blur-[1px] shadow-[0_30px_80px_-20px_rgba(244,63,94,0.8)]" />,
          },
          {
            depth: 1,
            className: "flex flex-col justify-end p-7",
            content: (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/70">Collectie 2026</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-white">Zonsondergang</p>
              </div>
            ),
          },
        ]}
      />
    </div>
  );
}
