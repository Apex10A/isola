"use client";

import { useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * Marks a block with data-inview="true" once it scrolls into view. Children
 * animate with CSS classes from globals.css:
 *   .draw-x     a rule that draws from left to right (scaleX)
 *   .mask-rise  text rising from behind an overflow-clipped parent (translateY)
 * Set a per-child delay with style={{ "--d": "0.2s" }}.
 * The hidden starting states only apply under prefers-reduced-motion: no-preference.
 */
export function InView({ children, className, as = "div", "aria-hidden": ariaHidden }: { children: ReactNode; className?: string; as?: "div" | "ol" | "ul"; "aria-hidden"?: boolean }) {
  const Tag = as;
  const ref = useRef<HTMLDivElement & HTMLOListElement & HTMLUListElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <Tag ref={ref} data-inview={inView ? "true" : "false"} className={className} aria-hidden={ariaHidden || undefined}>
      {children}
    </Tag>
  );
}
