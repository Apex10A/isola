"use client";

import { useInView } from "framer-motion";
import { useRef, type CSSProperties, type ReactNode } from "react";

/**
 * A list item that lands on the table when it scrolls into view, like a print
 * dropped from a little above (.piece-drop in globals.css). Items in one row
 * land one after another: --col is the item's column at the current breakpoint.
 * Hidden only under prefers-reduced-motion: no-preference; <noscript> shows it.
 */
export function Drop({ index, children, className = "" }: { index: number; children: ReactNode; className?: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <li
      ref={ref}
      data-drop={inView ? "in" : "out"}
      className={`piece-drop ${className}`}
      style={{ "--c2": index % 2, "--c3": index % 3 } as CSSProperties}
    >
      {children}
    </li>
  );
}
