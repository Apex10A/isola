import Image from "next/image";
import type { Photo as PhotoData, PlaceholderTone } from "@/config/types";
import photoData from "@/config/photo-data.json";

type PhotoMeta = { width: number; height: number; blurDataURL: string };
const meta = photoData as Record<string, PhotoMeta>;

const toneClass: Record<PlaceholderTone, string> = {
  green: "bg-green text-cream",
  greenDeep: "bg-green-deep text-cream",
  mustard: "bg-mustard text-ink",
  ink: "bg-ink text-cream",
  clay: "bg-clay text-ink",
  sand: "bg-sand text-ink",
  // Tailor's table photo slots: they show their label until a photo is added.
  slot: "bg-slot text-green",
  swatch: "bg-swatch text-cream",
};
const labelled: PlaceholderTone[] = ["slot", "swatch"];

type Props = {
  photo: PhotoData;
  /** Sets the box, usually an aspect ratio such as "aspect-[3/4]". */
  className?: string;
  /** Passed to next/image so the right width is served. */
  sizes: string;
  /** Only for the hero photo above the fold. */
  preload?: boolean;
  /** Extra classes for the <img>, e.g. an object-position such as "object-[30%_50%]". */
  imgClassName?: string;
  /** Show the small "Photo" label on the placeholder block. */
  label?: boolean;
};

/**
 * Shows a real photo when `src` is set, otherwise a flat coloured block that
 * keeps the same size and still exposes the alt text to screen readers.
 */
export function Photo({ photo, className = "", sizes, preload = false, imgClassName = "", label = true }: Props) {
  if (photo.src) {
    // A tiny blurred preview (built by `npm run photos`) shows while the photo loads.
    const m = meta[photo.src];
    return (
      <div className={`relative overflow-hidden bg-sand ${className}`}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          placeholder={m ? "blur" : "empty"}
          blurDataURL={m?.blurDataURL}
          className={`object-cover ${imgClassName}`}
        />
      </div>
    );
  }

  const tone = photo.tone ?? "slot";
  return (
    <div role="img" aria-label={photo.alt} className={`relative overflow-hidden ${toneClass[tone]} ${className}`}>
      {labelled.includes(tone) ? (
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center p-4 text-center text-[13px] leading-snug">
          {photo.alt}
        </span>
      ) : label ? (
        <span aria-hidden="true" className="absolute bottom-3 left-3 text-[0.65rem] font-medium uppercase tracking-[0.2em]">
          Photo
        </span>
      ) : null}
    </div>
  );
}
