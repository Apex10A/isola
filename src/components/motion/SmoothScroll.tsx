"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";

/**
 * Smooth, eased wheel scrolling (Lenis) on devices with a mouse or trackpad.
 * Touch scrolling stays native (syncTouch off), because phones already scroll
 * smoothly and hijacking touch feels worse. In-page anchor links (#pieces …)
 * glide to their section.
 *
 * Not started at all for prefers-reduced-motion, so scrolling stays fully
 * native; it is created or removed if the setting changes while the page is open.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;

    const start = () => {
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.1,
        smoothWheel: true,
        syncTouch: false,
        // Sections carry their own scroll-margin (scroll-mt-4), which Lenis honours.
        anchors: true,
        stopInertiaOnNavigate: true,
        // Let nested scroll areas (the order text box in the toast) scroll on their own.
        allowNestedScroll: true,
      });
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };
    const sync = () => (reduce.matches ? stop() : lenis ? null : start());

    sync();
    reduce.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      stop();
    };
  }, []);

  return null;
}
