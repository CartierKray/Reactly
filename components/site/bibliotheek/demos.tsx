"use client";

/**
 * components/site/bibliotheek/demos.tsx
 *
 * De live voorbeelden per component, elk in een eigen stukje JavaScript dat
 * pas laadt als het nodig is (een kaart in beeld, of de pagina van het
 * component).
 */

import dynamic from "next/dynamic";
import type { ComponentType } from "react";

export const DEMOS: Record<string, ComponentType> = {
  "mesh-gradient": dynamic(() => import("@/components/bibliotheek/demos/mesh-gradient")),
  "command-palette": dynamic(() => import("@/components/bibliotheek/demos/command-palette")),
  "stat-card": dynamic(() => import("@/components/bibliotheek/demos/stat-card")),
  "letter-pull-up": dynamic(() => import("@/components/bibliotheek/demos/letter-pull-up")),
  "reveal-card": dynamic(() => import("@/components/bibliotheek/demos/reveal-card")),
  "starfield": dynamic(() => import("@/components/bibliotheek/demos/starfield")),
  "animated-tabs": dynamic(() => import("@/components/bibliotheek/demos/animated-tabs")),
  "toggle-switch": dynamic(() => import("@/components/bibliotheek/demos/toggle-switch")),
  "countdown": dynamic(() => import("@/components/bibliotheek/demos/countdown")),
  "wavy-background": dynamic(() => import("@/components/bibliotheek/demos/wavy-background")),
  "flip-card": dynamic(() => import("@/components/bibliotheek/demos/flip-card")),
  "timeline": dynamic(() => import("@/components/bibliotheek/demos/timeline")),
  "gradient-text": dynamic(() => import("@/components/bibliotheek/demos/gradient-text")),
  "pulse-button": dynamic(() => import("@/components/bibliotheek/demos/pulse-button")),
  "team-card": dynamic(() => import("@/components/bibliotheek/demos/team-card")),
  "accordion": dynamic(() => import("@/components/bibliotheek/demos/accordion")),
  "dot-pattern": dynamic(() => import("@/components/bibliotheek/demos/dot-pattern")),
  "arrow-button": dynamic(() => import("@/components/bibliotheek/demos/arrow-button")),
  "spotlight-text": dynamic(() => import("@/components/bibliotheek/demos/spotlight-text")),
  "avatar-stack": dynamic(() => import("@/components/bibliotheek/demos/avatar-stack")),
  "copy-button": dynamic(() => import("@/components/bibliotheek/demos/copy-button")),
  "scroll-progress": dynamic(() => import("@/components/bibliotheek/demos/scroll-progress")),
  aurora: dynamic(() => import("@/components/bibliotheek/demos/aurora")),
  meteors: dynamic(() => import("@/components/bibliotheek/demos/meteors")),
  "grid-spotlight": dynamic(() => import("@/components/bibliotheek/demos/grid-spotlight")),
  "spotlight-card": dynamic(() => import("@/components/bibliotheek/demos/spotlight-card")),
  "border-beam": dynamic(() => import("@/components/bibliotheek/demos/border-beam")),
  "tilt-card": dynamic(() => import("@/components/bibliotheek/demos/tilt-card")),
  "text-shimmer": dynamic(() => import("@/components/bibliotheek/demos/text-shimmer")),
  "number-ticker": dynamic(() => import("@/components/bibliotheek/demos/number-ticker")),
  "word-rotate": dynamic(() => import("@/components/bibliotheek/demos/word-rotate")),
  typewriter: dynamic(() => import("@/components/bibliotheek/demos/typewriter")),
  "shimmer-button": dynamic(() => import("@/components/bibliotheek/demos/shimmer-button")),
  "magnetic-button": dynamic(() => import("@/components/bibliotheek/demos/magnetic-button")),
  marquee: dynamic(() => import("@/components/bibliotheek/demos/marquee")),
  orbit: dynamic(() => import("@/components/bibliotheek/demos/orbit")),
  dock: dynamic(() => import("@/components/bibliotheek/demos/dock")),
  "animated-list": dynamic(() => import("@/components/bibliotheek/demos/animated-list")),
  sparkles: dynamic(() => import("@/components/bibliotheek/demos/sparkles")),
  "retro-grid": dynamic(() => import("@/components/bibliotheek/demos/retro-grid")),
  "light-beams": dynamic(() => import("@/components/bibliotheek/demos/light-beams")),
  "glow-card": dynamic(() => import("@/components/bibliotheek/demos/glow-card")),
  "card-stack": dynamic(() => import("@/components/bibliotheek/demos/card-stack")),
  "bento-grid": dynamic(() => import("@/components/bibliotheek/demos/bento-grid")),
  "blur-reveal": dynamic(() => import("@/components/bibliotheek/demos/blur-reveal")),
  "scramble-text": dynamic(() => import("@/components/bibliotheek/demos/scramble-text")),
  "highlight-text": dynamic(() => import("@/components/bibliotheek/demos/highlight-text")),
  "ripple-button": dynamic(() => import("@/components/bibliotheek/demos/ripple-button")),
  "halo-button": dynamic(() => import("@/components/bibliotheek/demos/halo-button")),
  "compare-slider": dynamic(() => import("@/components/bibliotheek/demos/compare-slider")),
};
