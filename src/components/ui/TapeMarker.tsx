"use client";

import { useEffect, useRef, useState } from "react";

const MAJOR = 60; // px per major tick
const STEP = 5; // value per major tick

/**
 * An ink marker that follows the mouse along the measuring tape and shows the
 * reading under the cursor. Mouse and trackpad only: it never appears on touch.
 * Eased with requestAnimationFrame; with reduced motion it jumps to the cursor.
 */
export function TapeMarker() {
  const layer = useRef<HTMLDivElement>(null);
  const marker = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState<string | null>(null);

  useEffect(() => {
    const el = layer.current;
    const mk = marker.current;
    if (!el || !mk) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let target = 0, x = 0, frame = 0;
    const place = () => (mk.style.transform = `translateX(${x.toFixed(1)}px)`);
    const tick = () => {
      x += (target - x) * 0.25;
      place();
      frame = Math.abs(target - x) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target = e.clientX - el.getBoundingClientRect().left;
      setValue(((target / MAJOR) * STEP).toFixed(1).replace(/\.0$/, ""));
      if (reduce.matches) {
        x = target;
        place();
      } else if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => setValue(null);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={layer} className="absolute inset-0">
      <div
        ref={marker}
        data-tape-marker
        className={`pointer-events-none absolute inset-y-0 left-0 w-0 transition-opacity duration-200 ${value === null ? "opacity-0" : "opacity-100"}`}
      >
        <span className="absolute inset-y-0 -left-px w-0.5 bg-ink" />
        <span className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-ink px-1.5 py-0.5 text-xs font-medium tabular-nums text-cream">
          {value ?? ""}
        </span>
      </div>
    </div>
  );
}
