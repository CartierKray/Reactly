import { ShootingStars } from "@/components/bibliotheek/shooting-stars";

export default function ShootingStarsDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <ShootingStars className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl" frequency={1200}>
        <div className="text-center">
          <p className="text-4xl font-semibold tracking-tight text-white md:text-5xl">Doe een wens</p>
          <p className="mt-2 text-sm text-white/55">Wij maken hem waar.</p>
        </div>
      </ShootingStars>
    </div>
  );
}
