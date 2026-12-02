import { PixelTrail } from "@/components/bibliotheek/pixel-trail";

export default function PixelTrailDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <PixelTrail className="grid h-[22rem] w-full max-w-2xl cursor-crosshair place-items-center rounded-3xl bg-neutral-950" color="#818cf8">
        <div className="pointer-events-none text-center">
          <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Teken met je muis</p>
          <p className="mt-2 text-sm text-white/50">Elk vakje dooft rustig uit.</p>
        </div>
      </PixelTrail>
    </div>
  );
}
