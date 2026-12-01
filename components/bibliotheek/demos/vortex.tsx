import { Vortex } from "@/components/bibliotheek/vortex";

export default function VortexDemo() {
  return (
    <div className="flex size-full min-h-[24rem] items-center justify-center bg-white p-6 dark:bg-neutral-950">
      <Vortex className="flex size-full min-h-[22rem] items-center justify-center rounded-3xl px-6">
        <div className="pointer-events-none text-center">
          <h3 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">In de draaikolk</h3>
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-white/65">Honderden deeltjes die naar het midden spiralen.</p>
        </div>
      </Vortex>
    </div>
  );
}
