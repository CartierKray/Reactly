import { HexagonPattern } from "@/components/bibliotheek/hexagon-pattern";

export default function HexagonPatternDemo() {
  return (
    <div className="flex size-full items-center justify-center p-6">
      <HexagonPattern className="grid h-[22rem] w-full max-w-2xl place-items-center rounded-3xl border border-neutral-200 bg-white [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_100%)] dark:border-white/10 dark:bg-neutral-950">
        <div className="text-center">
          <p className="text-4xl font-semibold tracking-tight text-neutral-950 md:text-5xl dark:text-white">Sterk verbonden</p>
          <p className="mt-2 text-sm text-neutral-500 dark:text-white/50">Elke cel telt mee.</p>
        </div>
      </HexagonPattern>
    </div>
  );
}
