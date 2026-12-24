/**
 * Seed pieces for the concept. Replace with the owner's real pieces.
 *
 * - price: a number in Naira, or null to show "[PRICE]".
 * - photos: `src` is a path under /public/images, built by `npm run photos` from
 *   photos/manifest.json. null shows a labelled photo slot until the owner's photos
 *   arrive. `alt` is always required and describes what the photo actually shows.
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
      { src: null, alt: "Shirt dress photo", tone: "slot" },
      { src: null, alt: "Shirt dress, detail photo", tone: "slot" },
      { src: null, alt: "Shirt dress, back photo", tone: "slot" },
    ],
    fabricPhoto: { src: null, alt: "Ankara with Aso-oke pockets, close-up photo", tone: "swatch" },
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
      { src: null, alt: "Wide-leg trousers photo", tone: "slot" },
      { src: null, alt: "Wide-leg trousers, detail photo", tone: "slot" },
      { src: null, alt: "Wide-leg trousers, back photo", tone: "slot" },
    ],
    fabricPhoto: { src: null, alt: "Printed cotton with a fringed hem, close-up photo", tone: "swatch" },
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
      { src: null, alt: "Pinafore dress photo", tone: "slot" },
      { src: null, alt: "Pinafore dress, detail photo", tone: "slot" },
      { src: null, alt: "Pinafore dress, back photo", tone: "slot" },
    ],
    fabricPhoto: { src: null, alt: "Cowrie print, fits all body sizes, close-up photo", tone: "swatch" },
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
      { src: null, alt: "Two-piece set photo", tone: "slot" },
      { src: null, alt: "Two-piece set, detail photo", tone: "slot" },
      { src: null, alt: "Two-piece set, back photo", tone: "slot" },
    ],
    fabricPhoto: { src: null, alt: "Black and white print, unisex, close-up photo", tone: "swatch" },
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
      { src: null, alt: "Top and trouser set photo", tone: "slot" },
      { src: null, alt: "Top and trouser set, detail photo", tone: "slot" },
      { src: null, alt: "Top and trouser set, back photo", tone: "slot" },
    ],
    fabricPhoto: { src: null, alt: "Blue Ankara with beaded trim, close-up photo", tone: "swatch" },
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
      { src: null, alt: "Short-sleeve shirt photo", tone: "slot" },
      { src: null, alt: "Short-sleeve shirt, detail photo", tone: "slot" },
      { src: null, alt: "Short-sleeve shirt, back photo", tone: "slot" },
    ],
    fabricPhoto: { src: null, alt: "Bold print, relaxed fit, close-up photo", tone: "swatch" },
    sizes: READY_SIZES,
    fabrics: ["Bold print"],
  },
];

export function getPiece(id: string): Piece | undefined {
  return pieces.find((p) => p.id === id);
}
