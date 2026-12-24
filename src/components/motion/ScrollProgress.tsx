"use client";

import { m, useReducedMotion, useScroll, useSpring } from "framer-motion";

/** 2px mustard line at the top of the viewport that grows with scroll (scaleX only). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  // The spring adds easing; with reduced motion the line follows the scroll exactly.
  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 40, restDelta: 0.001 });

  return (
    <m.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-mustard"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}
