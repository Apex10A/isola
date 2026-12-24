export type PlaceholderTone = "green" | "greenDeep" | "mustard" | "ink" | "clay" | "sand" | "slot" | "swatch";

export type Photo = {
  /** Path under /public/images, e.g. "/images/hero.webp". null shows a coloured placeholder block. */
  src: string | null;
  /** Always required, also for placeholders. */
  alt: string;
  /** Colour of the placeholder block while src is null (default "slot"). */
  tone?: PlaceholderTone;
};
