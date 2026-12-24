import type { CSSProperties, ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Tilt in degrees, like a note written in a hurry. */
  rotate?: number;
  as?: ElementType;
  className?: string;
};

/**
 * A handwritten note (Caveat). Notes only, never body text. Colour comes from the
 * caller: green on paper (about 7.8:1), cream or mustard on deep green.
 */
export function Hand({ children, rotate = 0, as: Tag = "span", className = "" }: Props) {
  const style: CSSProperties | undefined = rotate ? { transform: `rotate(calc(${rotate}deg * var(--tilt, 1)))` } : undefined;
  return (
    <Tag className={`inline-block font-hand font-bold leading-tight ${className}`} style={style}>
      {children}
    </Tag>
  );
}
