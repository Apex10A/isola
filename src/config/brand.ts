/**
 * Everything brand-specific for the storefront lives here (and in pieces.ts).
 * To reuse this template for another boutique, replace this file and pieces.ts.
 *
 * Anything in [SQUARE BRACKETS] is a placeholder the owner still has to supply.
 * Do not replace placeholders with guesses: prices, times and policies must
 * come from the owner.
 */

import type { Photo } from "./types";

// Stand-in photos from Wikimedia Commons (credits at /credits) until the owner supplies her own.

// Hero: an editorial portrait on a flat deep-green background, subject on the
// left, empty space on the right for the headline. To be generated (prompt in
// photos/HERO-PROMPT.md); until then a flat deep-green block.
const heroPhoto: Photo = {
  src: "/images/hero-print.webp",
  alt: "Portrait of a woman in a mustard velvet headwrap and a green and gold print shirt, her hand resting on her cheek",
  tone: "greenDeep",
};

export const brand = {
  name: "ISOLA",
  tagline: "Style that speaks you.",
  /** Hero headline, one string per line. The line at `italicLine` is set in italic. */
  headline: ["Style that", "speaks you."],
  headlineItalicLine: 1,
  positioning:
    "African everyday wear you will actually live in. Made to order, unisex, custom sizing, ships nationwide.",
  hero: {
    photo: heroPhoto,
    primaryCta: "See the pieces",
    primaryHref: "#pieces",
    secondaryCta: "Order on DM",
    /** Handwritten notes around the hero (Caveat). */
    note: "measured twice, cut once",
    caption: "[piece name], size [__]",
    patternNote: "front, cut 2",
    dimension: "shoulder to hem: [__] in",
  },
  description:
    "ISOLA makes African everyday wear to order: unisex pieces, custom sizing, shipped nationwide.",

  /** Shown in the thin strip at the top. Set to "" when the store goes live. */
  conceptNotice: "Concept preview made for ISOLA, not a live store. Photos are licensed stand-ins, not ISOLA pieces; the hero portrait is AI-generated.",

  contact: {
    instagramHandle: "isola.ng",
    /** International format, digits only, e.g. "2348012345678". Empty hides the WhatsApp button. */
    whatsappNumber: "",
  },

  colors: {
    green: "#34523a",
    greenDeep: "#223a28",
    cream: "#f3ecda",
    ink: "#17201a",
    mustard: "#e0a62a",
    mutedOnCream: "#4a5247",
    mutedOnGreen: "#cfd8c4",
    /** Tailor's table: card paper for prints and slips, swatch green, photo slot tint. */
    card: "#fbf7ea",
    swatch: "#3c5c44",
    slot: "#d6dccb",
    /** Placeholder-only tones for photo blocks until real photos arrive. */
    clay: "#b8876a",
    sand: "#d9cdb0",
  },

  currency: { symbol: "₦", locale: "en-NG" },

  nav: [
    { label: "Pieces", href: "#pieces" },
    { label: "Your fabric", href: "#your-fabric" },
    { label: "How to order", href: "#how-to-order" },
    { label: "Size guide", href: "#size-guide" },
    { label: "FAQ", href: "#faq" },
  ],

  facts: ["Made to order", "Unisex", "Custom sizing", "Ships nationwide"],

  piecesSection: {
    heading: "The",
    headingItalic: "pieces",
    note: "every one made to order, in your size",
    orderLabel: "Order on DM",
    viewLabel: "View piece",
  },

  ownFabric: {
    note: "bring your own",
    heading: "Got 3 yards sitting in your",
    headingItalic: "wardrobe?",
    body: "Send us the fabric you have been saving and we will turn it into something you will actually wear. [YARDAGE NEEDED PER PIECE]",
    cta: "Send us your fabric",
    /** Three pinked swatches (licensed stand-in photos until the owner's arrive). */
    swatches: [
      { caption: "your fabric", photo: { src: "/images/swatch-your-fabric.webp", alt: "Wax print with orange flower motifs on green stripes" } },
      { caption: "becomes this", photo: { src: "/images/swatch-becomes-this.webp", alt: "Front of a finished wax-print shirt with dark buttons" } },
      { caption: "cut and pinned", photo: { src: "/images/swatch-cut-and-pinned.webp", alt: "Ankara fabric under the needle of a sewing machine" } },
    ] satisfies { caption: string; photo: Photo }[],
  },

  howToOrder: {
    heading: "How an order",
    headingItalic: "goes",
    note: "four steps, all in your DMs",
  },

  /** "How an order goes": four slips. Owner-specific terms stay placeholders. */
  steps: [
    { title: "Pick a piece", body: "Choose one below, or bring your own fabric." },
    { title: "Send your size", body: "Use the size guide, or send your measurements." },
    { title: "Confirm and pay", body: "[DEPOSIT AND PAYMENT TERMS]" },
    { title: "We make it, you wear it", body: "Ready in [X] days. Ships nationwide." },
  ],

  sizeGuide: {
    heading: "Size",
    headingItalic: "guide",
    note: "no size fits? we make it fit.",
    intro: "Our standard sizes. Every ISOLA piece can also be made to your exact measurements.",
    /** Table columns. Measurements stay [__] until the owner shares them. */
    columns: ["Size", "Bust (in)", "Waist (in)", "Hip (in)"],
    /** Ready sizes, from the owner's Size guide highlight. `short` prefixes the size in the order text. */
    readySizes: [
      { label: "Women's ready sizes", short: "Women's", sizes: ["6", "8", "10", "12", "14", "16", "18", "20"] },
      { label: "Men's ready sizes", short: "Men's", sizes: ["XS", "S", "M", "L", "XL", "XXL", "3XL"] },
    ],
    customHeading: "Need a different size?",
    customIntro: "Custom sizing is available. Send us these:",
    cta: "Send measurements on DM",
    measurements: [
      "Bust or chest",
      "Waist",
      "Hip",
      "Shoulder",
      "Length",
      "Inseam",
    ],
    photoTip: "Send a photo of a piece that fits you and we will work from that.",
  },

  reviewsHeading: "What customers",
  reviewsItalic: "say",
  reviewsNote: "straight from the chats",
  /**
   * Customer messages from the owner's Reviews highlight, quoted as written (emoji left
   * out). The highlight shows no names, so none are given; ask the owner before adding any.
   */
  reviews: [
    { quote: "Moni!!!!! This cloth wey you make ehnnn. You suppose pay me again chai. I too fine oo", author: "Customer message" },
    {
      quote:
        "Moni, thank you so so much for the outfit, I love the fitting on me, don't worry once I wear it for my event I will send you pictures and we will be making more o. Thank you so so much for bringing the idea to life",
      author: "Customer message",
    },
    { quote: "Love it. Color is great", author: "Customer message" },
  ],

  goodToKnow: {
    heading: "Good to",
    headingItalic: "know",
    items: [
      { q: "How long does an order take?", a: "[ANSWER]" },
      { q: "Do you ship nationwide?", a: "[ANSWER: delivery fees and times]" },
      { q: "What if it does not fit?", a: "[ANSWER: alterations and returns policy]" },
      { q: "How do I pay?", a: "[ANSWER: deposit and payment methods]" },
    ],
  },

  footer: {
    orderLabel: "Order on Instagram DM · @isola.ng",
  },

  order: {
    /** Toast shown after the order text is copied. */
    copiedToast: "Order text copied. Paste it in the DM",
    customSizeLabel: "Custom measurements",
    whatsappLabel: "Order on WhatsApp",
    sizeLegend: "Size",
    fabricLegend: "Fabric",
    /** Under the order buttons. True for the concept: orders are by DM and there is no online payment. */
    howItWorks:
      "Tapping Order on DM copies your order details, then opens our Instagram DM. Paste them there and we will reply. There is no payment on this site.",
    backToPieces: "All pieces",
    fabricHeading: "The fabric",
    greeting: "Hi ISOLA, I would like to order:",
    generalMessage: "Hi ISOLA, I would like to place an order.",
    customMessage: "Hi ISOLA, I would like to start a custom order with my own fabric.",
  },
} as const;

export type Brand = typeof brand;

export const instagramUrl = `https://instagram.com/${brand.contact.instagramHandle}`;
export const instagramDmUrl = `https://ig.me/m/${brand.contact.instagramHandle}`;
