import type { CSSProperties, ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Resting rotation in degrees (scaled down on phones by --tilt). */
  rot?: number;
  /** Frame size: "hero" (14px sides, 56px bottom for a caption) or "card" (12px, 20px bottom). */
  frame?: "hero" | "card";
  /** Things laid on top of the print, such as <Tape />. */
  over?: ReactNode;
  as?: ElementType;
  className?: string;
  paperClassName?: string;
  style?: CSSProperties;
};

/**
 * A photo print on the table: card paper with a white border, a soft shadow and a
 * small rotation. The motion classes (settle on load, drop in on scroll, lift on
 * hover) live in globals.css under .print.
 */
export function Print({ children, rot = 0, frame = "card", over, as: Tag = "div", className = "", paperClassName = "", style }: Props) {
  const pad = frame === "hero" ? "p-3.5 pb-14" : "p-3 pb-5";
  return (
    <Tag className={`print relative ${className}`} style={{ "--rot": `${rot}deg`, ...style } as CSSProperties}>
      <div className={`print-paper relative bg-card ${pad} ${paperClassName}`}>{children}</div>
      {over}
    </Tag>
  );
}
