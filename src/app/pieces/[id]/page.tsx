import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { brand } from "@/config/brand";
import { getPiece, pieces } from "@/config/pieces";
import { Container } from "@/components/ui/Container";
import { PieceGallery } from "@/components/piece/PieceGallery";
import { OrderPanel } from "@/components/piece/OrderPanel";
import { FabricReveal } from "@/components/piece/FabricReveal";
import { formatFromPrice } from "@/lib/format";
import { Hand } from "@/components/ui/Hand";

// Every piece page is built ahead of time from pieces.ts.
export function generateStaticParams() {
  return pieces.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/pieces/[id]">): Promise<Metadata> {
  const piece = getPiece((await params).id);
  if (!piece) return {};
  return { title: `${piece.name}: ${piece.fabricLine} | ${brand.name}`, description: `${piece.name}, ${piece.fabricLine}. ${brand.positioning}` };
}

export default async function PiecePage({ params }: PageProps<"/pieces/[id]">) {
  const piece = getPiece((await params).id);
  if (!piece) notFound();

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <div className="surface-light pb-4 pt-8 md:pt-12">
        <Container>
          <Link href="/#pieces" className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium">
            <span aria-hidden="true" className="transition-transform duration-300 ease-brand group-hover:-translate-x-1 motion-reduce:transition-none">
              ←
            </span>{" "}
            {brand.order.backToPieces}
          </Link>

          <div className="mt-4 grid gap-10 lg:mt-8 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
            <PieceGallery piece={piece} />

            <div className="lg:sticky lg:top-8 lg:self-start">
              <h1 className="font-display text-5xl leading-none md:text-6xl">{piece.name}</h1>
              <p className="mt-3 text-green">{piece.fabricLine}</p>
              <Hand rotate={-2} className="mt-2 text-[26px] text-green">{brand.piecesSection.note}</Hand>
              <p className="mt-5 border-y border-dashed border-green py-4 font-medium">{formatFromPrice(piece.price)}</p>
              <div className="mt-8">
                <OrderPanel piece={piece} />
              </div>
            </div>
          </div>
        </Container>
      </div>

      <FabricReveal piece={piece} />
    </main>
  );
}
