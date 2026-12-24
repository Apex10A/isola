import type { CSSProperties } from "react";
import type { Photo as PhotoData } from "@/config/types";
import { Photo } from "./Photo";
import { Hand } from "./Hand";

/* Pinking-shear edge: a zigzag along the top and bottom of the square. */
const teeth = Array.from({ length: 17 }, (_, i) => i * 6);
const top = teeth.map((x, i) => `${x}% ${i % 2 ? "7px" : "0"}`).join(",");
const bottom = [...teeth].reverse().map((x, i) => `${x}% ${i % 2 ? "calc(100% - 7px)" : "100%"}`).join(",");
export const PINKED = `polygon(${top},100% 4px,100% calc(100% - 4px),${bottom})`;

/** A square fabric swatch cut with pinking shears, slightly tilted, with a handwritten caption. */
export function Swatch({ photo, caption, rot = 0, className = "" }: { photo: PhotoData; caption: string; rot?: number; className?: string }) {
  return (
    <figure className={`tilt ${className}`} style={{ "--rot": `${rot}deg` } as CSSProperties}>
      <div style={{ clipPath: PINKED }}>
        <Photo photo={photo} sizes="(min-width: 1024px) 200px, 30vw" className="aspect-square w-full" />
      </div>
      <figcaption className="mt-2">
        <Hand className="text-2xl text-cream">{caption}</Hand>
      </figcaption>
    </figure>
  );
}
