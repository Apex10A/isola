import { InView } from "@/components/motion/InView";

/** A stitch line across the table: a 2px dashed green rule that draws from left to right on scroll. */
export function StitchRule() {
  return (
    <InView className="w-full" aria-hidden>
      <span aria-hidden="true" className="draw-x block border-t-2 border-dashed border-green" />
    </InView>
  );
}
