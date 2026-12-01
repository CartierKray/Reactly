import { ArrowRight, Play } from "lucide-react";

import { ShimmerButton } from "@/components/bibliotheek/shimmer-button";

export default function ShimmerButtonDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-4 p-8">
      <ShimmerButton>
        Start gratis proef
        <ArrowRight className="size-4" />
      </ShimmerButton>
      <ShimmerButton background="linear-gradient(180deg, #4f46e5 0%, #312e81 100%)" glow="129 140 248" shimmerDuration={3.6}>
        <Play className="size-4" />
        Bekijk de demo
      </ShimmerButton>
    </div>
  );
}
