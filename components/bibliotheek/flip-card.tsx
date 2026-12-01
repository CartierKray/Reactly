"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Flip Card
 *
 * Een kaart met een voor- en achterkant die in 3D omdraait: bij hover met de
 * muis, met een tik op telefoon en met Enter of spatie op het toetsenbord.
 * Geef de kaart een vaste maat via className.
 */

export interface FlipCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** De voorkant. */
  front: React.ReactNode;
  /** De achterkant. */
  back: React.ReactNode;
  /** Draai bij hover met de muis (tikken en het toetsenbord werken altijd). */
  flipOnHover?: boolean;
  /** Om de verticale ("horizontal") of horizontale as ("vertical"). */
  direction?: "horizontal" | "vertical";
}

export function FlipCard({ front, back, flipOnHover = true, direction = "horizontal", className, ...props }: FlipCardProps) {
  const [om, setOm] = React.useState(false);
  const draai = direction === "horizontal" ? "rotateY(180deg)" : "rotateX(180deg)";

  return (
    <div className={cn("group/flip rounded-3xl [perspective:1400px]", className)} {...props}>
      <div
        role="button"
        tabIndex={0}
        aria-pressed={om}
        aria-label={om ? "Toon de voorkant" : "Toon de achterkant"}
        onPointerUp={(e) => {
          if (flipOnHover && e.pointerType === "mouse") return;
          setOm((v) => !v);
        }}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOm((v) => !v);
          }
        }}
        className={cn(
          "relative size-full rounded-[inherit] outline-none transition-transform duration-700 ease-[cubic-bezier(.2,.75,.2,1)] [transform-style:preserve-3d] focus-visible:ring-2 focus-visible:ring-indigo-500/60 motion-reduce:transition-none",
          flipOnHover && (direction === "horizontal" ? "group-hover/flip:[transform:rotateY(180deg)]" : "group-hover/flip:[transform:rotateX(180deg)]"),
        )}
        style={om ? { transform: draai } : undefined}
      >
        <div className="absolute inset-0 overflow-hidden rounded-[inherit] [backface-visibility:hidden]">{front}</div>
        <div className="absolute inset-0 overflow-hidden rounded-[inherit] [backface-visibility:hidden]" style={{ transform: draai }}>
          {back}
        </div>
      </div>
    </div>
  );
}
