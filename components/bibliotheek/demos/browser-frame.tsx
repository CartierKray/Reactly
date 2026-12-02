import { BrowserFrame } from "@/components/bibliotheek/browser-frame";

export default function BrowserFrameDemo() {
  return (
    <div className="flex size-full items-center justify-center p-8">
      <BrowserFrame url="bakkerijbos.nl" className="max-w-2xl">
        <div className="grid h-64 grid-cols-5 bg-[#fdf8f1]">
          <div className="col-span-3 flex flex-col justify-center gap-3 p-8">
            <span className="w-fit rounded-full bg-amber-100 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-800">Vers van de bakker</span>
            <p className="text-2xl font-semibold leading-tight tracking-tight text-neutral-900">Vanavond bestellen, morgen ophalen.</p>
            <span className="h-9 w-32 rounded-lg bg-neutral-900" />
          </div>
          <div className="col-span-2 m-5 rounded-2xl bg-gradient-to-br from-amber-300 to-orange-500" />
        </div>
      </BrowserFrame>
    </div>
  );
}
