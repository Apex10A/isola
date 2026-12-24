import { ViewTransition } from "react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { pieces } from "@/config/pieces";
import { OrderButton } from "@/components/order/OrderButton";
import { Photo } from "@/components/ui/Photo";
import { Print } from "@/components/ui/Print";
import { Tape } from "@/components/ui/Tape";
import { Hand } from "@/components/ui/Hand";
import { StitchRule } from "@/components/ui/StitchRule";
import { TableHeading } from "@/components/ui/TableHeading";
import { formatFromPrice } from "@/lib/format";
import { Drop } from "@/components/motion/Drop";

/* Each print lies a little differently: its own tilt and its own strip of tape. */
const ROT = [-1.5, 1.2, -0.8, 1.6, -1.2, 0.9];
const TAPE = [
  { left: "calc(50% - 55px)", angle: -3 },
  { left: "30%", angle: 4 },
  { left: "58%", angle: -6 },
  { left: "40%", angle: 3 },
  { left: "22%", angle: -4 },
  { left: "48%", angle: 5 },
];

/**
 * The pieces as six prints taped to the table (from pieces.ts). The photo and name
 * open the piece page; "Order on DM" copies the order text and opens the DM.
 * The middle column sits a little lower, so the rows don't look ruled.
 */
export function PiecesTable() {
  const { heading, headingItalic, note } = brand.piecesSection;

  return (
    <section id="pieces" aria-labelledby="pieces-title" className="surface-light scroll-mt-4">
      <StitchRule />
      <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-16 md:px-14 md:pt-[84px]">
        <TableHeading id="pieces-title" heading={heading} italic={headingItalic} note={note} />

        <ul className="mt-14 grid gap-x-9 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {pieces.map((p, i) => {
            const tape = TAPE[i % TAPE.length];
            const offset = `${i % 2 === 1 ? "sm:mt-7" : ""} ${i % 3 === 1 ? "lg:mt-7" : "lg:mt-0"}`;
            return (
              <Drop key={p.id} index={i} className={offset}>
                <Print
                  rot={ROT[i % ROT.length]}
                  className="piece-card"
                  paperClassName="shadow-[0_10px_24px_rgb(23_32_26/0.15)]"
                  over={<Tape left={tape.left} angle={tape.angle} />}
                >
                  <Link href={`/pieces/${p.id}`} className="block outline-offset-4">
                    <ViewTransition name={`piece-photo-${p.id}`} share="morph" default="none">
                      <Photo photo={p.photos[0]} sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw" className="aspect-[3/4] w-full" />
                    </ViewTransition>
                    <span className="mt-3.5 flex items-baseline justify-between gap-3">
                      <span className="font-display text-[26px] leading-tight">{p.name}</span>
                      <Hand className="shrink-0 text-[26px] text-green">No. {String(i + 1).padStart(2, "0")}</Hand>
                    </span>
                  </Link>
                  <div className="mt-2 flex items-center justify-between gap-3 text-[15px]">
                    <span>{formatFromPrice(p.price)}</span>
                    <OrderButton
                      intent={{ kind: "piece", pieceId: p.id }}
                      srContext={p.name}
                      className="inline-flex min-h-11 items-center font-medium"
                    >
                      <span className="border-b border-ink pb-0.5">{brand.piecesSection.orderLabel}</span>
                    </OrderButton>
                  </div>
                </Print>
              </Drop>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
