"use client";

import { useInView } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** Seconds, for staggering siblings. */
  delay?: number;
  /** Distance to rise, in px. */
  y?: number;
  as?: "div" | "li";
};

/**
 * Fades and rises into place once, when scrolled into view.
 *
 * The hidden starting state lives in CSS (globals.css, [data-reveal]) inside
 * `prefers-reduced-motion: no-preference`, so visitors who ask for reduced
 * motion get the final state straight from the server HTML: no fade, no
 * movement, and nothing hidden while JavaScript loads. Framer's useInView only
 * flips the attribute; the transition itself is transform + opacity in CSS.
 * Children can use .draw-x / .mask-rise / .fade-up / .reveal-zoom; they inherit
 * this block's delay as --d unless they set their own.
 */
export function Reveal({ children, className, delay = 0, y = 24, as = "div" }: Props) {
  const Tag = as;
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <Tag
      ref={ref}
      data-reveal={inView ? "shown" : "hidden"}
      className={className}
      style={{ "--reveal-y": `${y}px`, "--d": `${delay}s`, transitionDelay: `${delay}s` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
