"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode, type SVGProps } from "react";

/**
 * An inline SVG whose `.draw-path` paths draw themselves (stroke-dashoffset) when
 * it scrolls into view. Give each such path pathLength="1". Dashed lines draw
 * through a mask: put the solid `.draw-path` in a <mask> and the dashed line under it.
 * Reduced motion and no-JS show the finished drawing (globals.css).
 */
export function DrawnSvg({ children, ...rest }: SVGProps<SVGSVGElement> & { children: ReactNode }) {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  return (
    <svg ref={ref} aria-hidden="true" data-inview={inView ? "true" : "false"} {...rest}>
      {children}
    </svg>
  );
}
