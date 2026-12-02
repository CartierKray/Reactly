import { ParallaxLayers } from "@/components/bibliotheek/parallax-layers";

export default function ParallaxLayersDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <ParallaxLayers
        className="h-[22rem] w-full max-w-2xl rounded-3xl bg-gradient-to-b from-[#1e1b4b] to-[#0f172a]"
        layers={[
          { depth: 0.15, content: <div className="absolute left-[12%] top-[14%] size-24 rounded-full bg-amber-200 shadow-[0_0_60px_10px_rgba(253,230,138,0.35)]" /> },
          {
            depth: 0.35,
            content: <div className="absolute inset-x-0 bottom-0 h-40 bg-[#312e81] [clip-path:polygon(0_70%,15%_30%,32%_60%,50%_15%,68%_55%,85%_25%,100%_60%,100%_100%,0_100%)]" />,
          },
          {
            depth: 0.7,
            content: <div className="absolute inset-x-[-5%] bottom-0 h-28 bg-[#1e1b4b] [clip-path:polygon(0_60%,20%_20%,40%_55%,58%_10%,78%_50%,100%_25%,100%_100%,0_100%)]" />,
          },
          { depth: 1, content: <div className="absolute inset-x-[-8%] bottom-[-10px] h-16 rounded-t-[50%] bg-[#0b0a1a]" /> },
        ]}
      >
        <div className="grid h-[22rem] place-items-center text-center">
          <div>
            <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Diepte zonder 3D</p>
            <p className="mt-2 text-sm text-white/55">Beweeg je muis over de scène.</p>
          </div>
        </div>
      </ParallaxLayers>
    </div>
  );
}
