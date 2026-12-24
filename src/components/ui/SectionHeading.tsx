import type { CSSProperties, ReactNode } from "react";
import { InView } from "@/components/motion/InView";

/**
 * Section title that rises from behind a mask when it scrolls into view,
 * echoing the hero headline. The mask clips vertically only, so italics and
 * descenders are not cut off. Anything passed as `after` (an intro line, a
 * button row) fades up just behind it.
 */
export function SectionHeading({
  id,
  children,
  className = "font-display text-4xl md:text-6xl",
  after,
  wrapperClassName,
}: {
  id: string;
  children: ReactNode;
  className?: string;
  after?: ReactNode;
  wrapperClassName?: string;
}) {
  return (
    <InView className={wrapperClassName}>
      <h2 id={id} className={className}>
        <span className="block pb-[0.08em] [overflow-y:clip]">
          <span className="mask-rise block">{children}</span>
        </span>
      </h2>
      {after ? (
        <div className="fade-up" style={{ "--d": "0.15s" } as CSSProperties}>
          {after}
        </div>
      ) : null}
    </InView>
  );
}
