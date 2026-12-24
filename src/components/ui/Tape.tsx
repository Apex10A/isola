import type { CSSProperties } from "react";

type Props = {
  /** Horizontal position along the top edge, e.g. "34%". */
  left?: string;
  /** Angle in degrees. */
  angle?: number;
  width?: number;
  className?: string;
  style?: CSSProperties;
};

/** A strip of semi-transparent mustard washi tape holding a print down. Decorative. */
export function Tape({ left = "40%", angle = -4, width = 110, className = "", style }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`tape pointer-events-none absolute -top-3.5 h-7 bg-mustard/80 ${className}`}
      style={{ left, width, "--tape-rot": `${angle}deg`, ...style } as CSSProperties}
    />
  );
}
