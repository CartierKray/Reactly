import { FlickeringGrid } from "@/components/bibliotheek/flickering-grid";

export default function FlickeringGridDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <FlickeringGrid className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl border border-neutral-200 bg-white [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_95%)] dark:border-white/10 dark:bg-neutral-950">
        <p className="text-4xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">Altijd aan</p>
      </FlickeringGrid>
    </div>
  );
}
