"use client";

import { m, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { brand } from "@/config/brand";
import type { Piece } from "@/config/pieces";
import { Photo } from "@/components/ui/Photo";
import { Container } from "@/components/ui/Container";
import { Print } from "@/components/ui/Print";
import { Tape } from "@/components/ui/Tape";
import { StitchRule } from "@/components/ui/StitchRule";
import { TableHeading } from "@/components/ui/TableHeading";

/**
 * The fabric close-up wipes across the piece photo from left to right as the
 * block scrolls into the middle of the screen (clip-path inset, tied to scroll).
 * Reduced motion: the close-up is shown in full, no wipe.
 */
export function FabricReveal({ piece }: { piece: Piece }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "center 0.5"] });
  const clipPath = useTransform(scrollYProgress, (v) => `inset(0 ${(1 - v) * 100}% 0 0)`);
  // A thin mustard edge leads the wipe (transform only).
  const edgeX = useTransform(scrollYProgress, (v) => `${v * 100}%`);
  const edgeOpacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  // The main photo underneath, the fabric close-up wiping over it.
  const base = piece.photos[0];

  return (
    <section aria-labelledby="fabric-title" className="surface-light mt-12">
      <StitchRule />
      <Container className="grid gap-10 py-16 md:grid-cols-[1fr_2fr] md:items-end md:gap-12 md:py-24">
        <div>
          <TableHeading id="fabric-title" heading={brand.order.fabricHeading} className="flex-col items-start" />
          <p className="mt-4 text-green">{piece.fabricLine}</p>
        </div>

        <Print rot={-0.8} paperClassName="shadow-[0_10px_24px_rgb(23_32_26/0.15)]" over={<Tape left="44%" angle={4} width={130} />}>
          <div ref={ref} className="relative overflow-hidden">
            <Photo photo={base} sizes="(min-width: 768px) 60vw, 100vw" className="aspect-[4/5] w-full md:aspect-[4/3]" />
            <m.div className="absolute inset-0" style={reduce ? undefined : { clipPath }}>
              <Photo photo={piece.fabricPhoto} sizes="(min-width: 768px) 60vw, 100vw" className="h-full w-full" />
            </m.div>
            {reduce ? null : (
              // Full-size layer so the percentage x is a share of the photo's width.
              <m.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ x: edgeX, opacity: edgeOpacity }}>
                <span className="absolute inset-y-0 left-0 w-0.5 -translate-x-full bg-mustard" />
              </m.div>
            )}
          </div>
        </Print>
      </Container>
    </section>
  );
}
