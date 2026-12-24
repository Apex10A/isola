/**
 * Seed pieces for the concept. Replace with the owner's real pieces.
 *
 * - price: a number in Naira, or null to show "[PRICE]".
 * - photos: `src` is a path under /public/images, built by `npm run photos` from
 *   photos/manifest.json. For now they are licensed stand-ins from Wikimedia Commons
 *   (see /credits), not ISOLA pieces; null shows a labelled photo slot. `alt` is always required and describes what the photo actually shows.
 * - sizes: groups of ready sizes (from the Size guide highlight in brand.ts). Every
 *   piece offers both women's and men's sizes for now; confirm per piece with the owner.
 *   "Custom measurements" is always offered on top of these.
 * - fabrics: the fabric selector only shows when there is more than one.
 */

import { brand } from "./brand";
import type { Photo } from "./types";

export type { Photo };

export type Piece = {
  id: string;
  name: string;
  /** Short label shown in the pill on the active carousel card. */
  category: string;
  fabricLine: string;
  price: number | null;
  photos: Photo[];
  /** Close-up used by the fabric reveal on the piece page. */
  fabricPhoto: Photo;
  sizes: readonly SizeGroup[];
  fabrics: string[];
};

export type SizeGroup = { label: string; short: string; sizes: readonly string[] };

const READY_SIZES: readonly SizeGroup[] = brand.sizeGuide.readySizes;

export const pieces: Piece[] = [
  {
    id: "shirt-dress",
    name: "Shirt dress",
    category: "Dress",
    fabricLine: "Ankara with Aso-oke pockets",
    price: null,
    photos: [
      { src: "/images/shirt-dress.webp", alt: "Long-sleeved maxi dress in a purple, yellow and red Ankara print on a shop mannequin" },
      { src: "/images/shirt-dress-detail.webp", alt: "Close-up of the smocked bodice and print of the maxi dress" },
      { src: "/images/fabric-blue-waxprint.webp", alt: "Wax print close-up: blue loops on a mustard and brown pattern" },
    ],
    fabricPhoto: { src: "/images/fabric-blue-waxprint.webp", alt: "Wax print close-up: blue loops on a mustard and brown pattern" },
    sizes: READY_SIZES,
    fabrics: ["Ankara with Aso-oke pockets"],
  },
  {
    id: "wide-leg-trousers",
    name: "Wide-leg trousers",
    category: "Trousers",
    fabricLine: "Printed cotton with a fringed hem",
    price: null,
    photos: [
      { src: "/images/wide-leg-trousers.webp", alt: "Wide-leg trousers in a dark teal print with an orange printed top, shown on a runway" },
      { src: "/images/wide-leg-trousers-detail.webp", alt: "Close-up of the wide teal print trouser legs" },
      { src: "/images/fabric-adire.webp", alt: "A tall stack of folded adire fabrics in orange, blue and green" },
    ],
    fabricPhoto: { src: "/images/fabric-adire.webp", alt: "A tall stack of folded adire fabrics in orange, blue and green" },
    sizes: READY_SIZES,
    fabrics: ["Printed cotton"],
  },
  {
    id: "pinafore-dress",
    name: "Pinafore dress",
    category: "Dress",
    fabricLine: "Cowrie print, fits all body sizes",
    price: null,
    photos: [
      { src: "/images/pinafore-dress.webp", alt: "Sleeveless mustard and black print dress with a full skirt on a shop mannequin" },
      { src: "/images/pinafore-dress-detail.webp", alt: "Close-up of the mustard and black print and the gathered waist" },
      { src: "/images/fabric-flower-rolls.webp", alt: "Rolls of wax print with orange and green flower motifs" },
    ],
    fabricPhoto: { src: "/images/fabric-flower-rolls.webp", alt: "Rolls of wax print with orange and green flower motifs" },
    sizes: READY_SIZES,
    fabrics: ["Cowrie print"],
  },
  {
    id: "two-piece-set",
    name: "Two-piece set",
    category: "Set",
    fabricLine: "Black and white print, unisex",
    price: null,
    photos: [
      { src: "/images/two-piece-set.webp", alt: "Fuchsia print top with a tie waist over black trousers on a shop mannequin" },
      { src: "/images/two-piece-set-detail.webp", alt: "Close-up of the fuchsia print top and its tie waist" },
      { src: "/images/fabric-patchwork.webp", alt: "Strips of different wax prints sewn side by side" },
    ],
    fabricPhoto: { src: "/images/fabric-patchwork.webp", alt: "Strips of different wax prints sewn side by side" },
    sizes: READY_SIZES,
    fabrics: ["Black and white print"],
  },
  {
    id: "top-and-trouser-set",
    name: "Top and trouser set",
    category: "Set",
    fabricLine: "Blue Ankara with beaded trim",
    price: null,
    photos: [
      { src: "/images/top-trouser-set.webp", alt: "Matching top and trousers in a pink and blue flower print, worn on a runway" },
      { src: "/images/top-trouser-set-detail.webp", alt: "Close-up of the pink and blue flower print trousers" },
      { src: "/images/fabric-blue-reams.webp", alt: "Folded reams of bright blue, yellow and red wax print" },
    ],
    fabricPhoto: { src: "/images/fabric-blue-reams.webp", alt: "Folded reams of bright blue, yellow and red wax print" },
    sizes: READY_SIZES,
    fabrics: ["Blue Ankara with beaded trim"],
  },
  {
    id: "short-sleeve-shirt",
    name: "Short-sleeve shirt",
    category: "Shirt",
    fabricLine: "Bold print, relaxed fit",
    price: null,
    photos: [
      { src: "/images/short-sleeve-shirt.webp", alt: "Button-up shirt in a blue, cream and olive wax print" },
      { src: "/images/short-sleeve-shirt-detail.webp", alt: "Close-up of the shirt front, buttons and print" },
      { src: "/images/fabric-stack.webp", alt: "A pile of folded wax prints in yellow, blue and red" },
    ],
    fabricPhoto: { src: "/images/fabric-stack.webp", alt: "A pile of folded wax prints in yellow, blue and red" },
    sizes: READY_SIZES,
    fabrics: ["Bold print"],
  },
];

export function getPiece(id: string): Piece | undefined {
  return pieces.find((p) => p.id === id);
}
