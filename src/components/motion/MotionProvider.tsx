"use client";

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import type { ReactNode } from "react";

/**
 * LazyMotion + the `m` component load only the animation features this site
 * uses (domAnimation), instead of the full `motion` bundle. `strict` makes a
 * stray `motion.*` component throw in development so the saving is kept.
 *
 * With reducedMotion="user", Framer Motion skips transform animations for
 * visitors who ask for reduced motion. Scroll-linked effects check
 * useReducedMotion() themselves, because this setting does not cover them.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
