"use client";

import { MotionConfig } from "motion/react";

/** Respecteert "verminder beweging" van het besturingssysteem voor alle animaties. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </MotionConfig>
  );
}
