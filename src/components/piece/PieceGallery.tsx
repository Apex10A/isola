import { ViewTransition } from "react";
import type { Piece } from "@/config/pieces";
import { Photo } from "@/components/ui/Photo";
import { Print } from "@/components/ui/Print";
import { Tape } from "@/components/ui/Tape";

/* Each print lies a little differently on the table. */
const ROT = [-1, 1.4, -1.6];
const TAPE = [
  { left: "calc(50% - 55px)", angle: -3 },
  { left: "30%", angle: 5 },
  { left: "52%", angle: -4 },
];

/**
 * The piece's photos as taped prints. Phones: a swipeable row with the next
 * print peeking in, so the order panel stays close to the top. Desktop: the
 * first print large, the rest side by side under it.
 */
export function PieceGallery({ piece }: { piece: Piece }) {
  return (
    <section
      aria-label={`Photos of the ${piece.name.toLowerCase()}`}
      // Focusable so keyboard users can scroll the row with the arrow keys.
      tabIndex={0}
      className="-mx-5 flex snap-x snap-mandatory scroll-pl-5 gap-4 overflow-x-auto px-5 pb-6 pt-6 md:scroll-pl-8 [scrollbar-width:none] md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:px-0"
    >
      {piece.photos.map((photo, i) => {
        const tape = TAPE[i % TAPE.length];
        const photoEl = <Photo photo={photo} preload={i === 0} sizes="(min-width: 1024px) 30vw, 85vw" className="aspect-[3/4] w-full" />;
        return (
          <Print
            key={i}
            rot={ROT[i % ROT.length]}
            className={`w-[85%] shrink-0 snap-start lg:w-auto ${i === 0 ? "lg:col-span-2" : ""}`}
            paperClassName="shadow-[0_10px_24px_rgb(23_32_26/0.15)]"
            over={<Tape left={tape.left} angle={tape.angle} />}
          >
            {/* The first photo shares its name with the card photo, so it morphs in from the grid. */}
            {i === 0 ? (
              <ViewTransition name={`piece-photo-${piece.id}`} share="morph" default="none">
                {photoEl}
              </ViewTransition>
            ) : (
              photoEl
            )}
          </Print>
        );
      })}
    </section>
  );
}
