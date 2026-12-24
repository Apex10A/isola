import type { CSSProperties } from "react";
import { InView } from "@/components/motion/InView";
import { Hand } from "./Hand";

type Props = {
  id: string;
  /** Upright words, then the word(s) set in italic. */
  heading: string;
  italic?: string;
  /** Handwritten note on the right. */
  note?: string;
  /** "paper" (ink title, green note) or "green" (cream title, mustard note). */
  surface?: "paper" | "green";
  className?: string;
};

/**
 * A section title in Bodoni with its last word in italic, rising out of a mask on
 * scroll, and a handwritten note beside it, as if pencilled on the table.
 */
export function TableHeading({ id, heading, italic, note, surface = "paper", className = "" }: Props) {
  return (
    <InView className={`flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 ${className}`}>
      <h2 id={id} className="font-display text-[clamp(44px,5vw,64px)] leading-none">
        <span className="block pb-[0.08em] [overflow-y:clip]">
          <span className="mask-rise block">
            {heading} {italic ? <i>{italic}</i> : null}
          </span>
        </span>
      </h2>
      {note ? (
        <span className="fade-up" style={{ "--d": "0.2s" } as CSSProperties}>
          <Hand rotate={-2} className={`text-[26px] md:text-[28px] ${surface === "green" ? "text-mustard" : "text-green"}`}>
            {note}
          </Hand>
        </span>
      ) : null}
    </InView>
  );
}
