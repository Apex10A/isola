import type { CSSProperties } from "react";
import { brand } from "@/config/brand";
import { Reveal } from "@/components/motion/Reveal";
import { Tape } from "@/components/ui/Tape";
import { TableHeading } from "@/components/ui/TableHeading";

const SLIP_ROT = [-1.2, 0.8, -0.6];
const TAPE = [
  { left: "38%", angle: -4 },
  { left: "20%", angle: 3 },
  { left: "55%", angle: -2 },
];

/** Real customer messages from the owner's Reviews highlight, pinned to the table as paper slips. */
export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="surface-light">
      <div className="mx-auto max-w-[1280px] px-5 pb-24 md:px-14">
        <TableHeading id="reviews-title" heading={brand.reviewsHeading} italic={brand.reviewsItalic} note={brand.reviewsNote} />
        <ul className="mt-14 grid items-start gap-x-8 gap-y-12 md:grid-cols-3">
          {brand.reviews.map((review, i) => (
            <Reveal as="li" key={i} delay={i * 0.09}>
              <figure
                className="tilt relative bg-card px-7 pb-7 pt-9 shadow-[0_10px_24px_rgb(23_32_26/0.12)]"
                style={{ "--rot": `${SLIP_ROT[i % SLIP_ROT.length]}deg` } as CSSProperties}
              >
                <blockquote className="font-display text-[22px] italic leading-snug">“{review.quote}”</blockquote>
                <figcaption className="mt-5 text-sm text-green">{review.author}</figcaption>
                <Tape left={TAPE[i % TAPE.length].left} angle={TAPE[i % TAPE.length].angle} />
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
