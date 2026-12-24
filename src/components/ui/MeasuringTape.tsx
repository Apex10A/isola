import { TapeMarker } from "./TapeMarker";

/** Major tick every 60px (numbered 0, 5, 10 … 160), minor tick every 12px. */
export const TAPE_MAJOR = 60;
export const TAPE_STEP = 5;
const NUMBERS = Array.from({ length: 33 }, (_, i) => i * TAPE_STEP);

/**
 * A tailor's measuring tape across the page: a mustard band with 2px ink edges,
 * ticks drawn with CSS gradients (no image), numbers at each major tick, and a
 * marker that follows the mouse. Decorative, so hidden from screen readers.
 */
export function MeasuringTape() {
  return (
    <div
      aria-hidden="true"
      className="relative h-[46px] select-none overflow-hidden border-y-2 border-ink bg-mustard text-ink"
      style={{
        backgroundImage: `repeating-linear-gradient(90deg, var(--color-ink) 0 2px, transparent 2px ${TAPE_MAJOR}px), repeating-linear-gradient(90deg, var(--color-ink) 0 1px, transparent 1px 12px)`,
        backgroundSize: "100% 24px, 100% 12px",
        backgroundRepeat: "repeat-x",
        backgroundPosition: "0 100%, 0 100%",
      }}
    >
      <div className="absolute left-0 top-0 flex whitespace-nowrap">
        {NUMBERS.map((n) => (
          <span key={n} className="block w-[60px] flex-none pl-[5px] pt-[7px] text-[13px] font-medium leading-none tabular-nums">
            {n}
          </span>
        ))}
      </div>
      <TapeMarker />
    </div>
  );
}
