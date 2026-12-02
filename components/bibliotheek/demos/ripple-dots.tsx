import { RippleDots } from "@/components/bibliotheek/ripple-dots";

export default function RippleDotsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <RippleDots className="grid h-[22rem] w-full max-w-2xl cursor-pointer place-items-center rounded-3xl bg-neutral-950">
        <div className="pointer-events-none text-center">
          <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Maak golven</p>
          <p className="mt-2 text-sm text-white/50">Klik ergens in het vlak.</p>
        </div>
      </RippleDots>
    </div>
  );
}
