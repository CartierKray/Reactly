"use client";

import * as React from "react";
import { BarChart3, Globe, Mail, ShoppingCart, User } from "lucide-react";

import { AnimatedBeam, BeamNode } from "@/components/bibliotheek/animated-beam";

export default function AnimatedBeamDemo() {
  const vak = React.useRef<HTMLDivElement>(null);
  const site = React.useRef<HTMLDivElement>(null);
  const shop = React.useRef<HTMLDivElement>(null);
  const mail = React.useRef<HTMLDivElement>(null);
  const hub = React.useRef<HTMLDivElement>(null);
  const klant = React.useRef<HTMLDivElement>(null);
  const data = React.useRef<HTMLDivElement>(null);

  return (
    <div className="flex size-full items-center justify-center p-6">
      <div ref={vak} className="relative flex w-full max-w-xl items-center justify-between px-4 py-6">
        <div className="flex flex-col gap-10">
          <BeamNode ref={site}>
            <Globe />
          </BeamNode>
          <BeamNode ref={shop}>
            <ShoppingCart />
          </BeamNode>
          <BeamNode ref={mail}>
            <Mail />
          </BeamNode>
        </div>
        <BeamNode ref={hub} className="size-16 border-0 bg-neutral-950 text-2xl font-bold italic text-white dark:bg-white dark:text-neutral-950">
          R
        </BeamNode>
        <div className="flex flex-col gap-16">
          <BeamNode ref={klant}>
            <User />
          </BeamNode>
          <BeamNode ref={data}>
            <BarChart3 />
          </BeamNode>
        </div>
        <AnimatedBeam containerRef={vak} fromRef={site} toRef={hub} curvature={-40} />
        <AnimatedBeam containerRef={vak} fromRef={shop} toRef={hub} delay={0.6} />
        <AnimatedBeam containerRef={vak} fromRef={mail} toRef={hub} curvature={40} delay={1.2} />
        <AnimatedBeam containerRef={vak} fromRef={hub} toRef={klant} curvature={30} delay={0.3} gradientStart="#8b5cf6" gradientStop="#06b6d4" />
        <AnimatedBeam containerRef={vak} fromRef={hub} toRef={data} curvature={-30} delay={0.9} gradientStart="#8b5cf6" gradientStop="#06b6d4" />
      </div>
    </div>
  );
}
