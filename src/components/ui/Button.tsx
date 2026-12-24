import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "green" | "ink" | "outlineLight" | "outlineDark";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 px-5 text-sm font-medium tracking-wide " +
  "transition-[color,background-color,border-color,transform] duration-300 ease-brand select-none " +
  // A slight press on tap/click; none for reduced motion.
  "active:scale-[0.97] motion-reduce:active:scale-100";

const variants: Record<Variant, string> = {
  // Ink on mustard: about 9:1 contrast.
  primary: "bg-mustard text-ink hover:bg-mustard-press",
  // Cream on forest green (about 8:1), the main button on paper.
  green: "bg-green text-cream hover:bg-green-deep",
  // Cream on ink, for the mustard section where a mustard button would vanish.
  ink: "bg-ink text-cream hover:bg-green-deep",
  // Cream outline for green, deep green and ink backgrounds.
  outlineLight: "border border-cream/70 text-cream hover:border-cream hover:bg-cream hover:text-ink",
  // Ink outline for cream and mustard backgrounds.
  outlineDark: "border border-ink/70 text-ink hover:border-ink hover:bg-ink hover:text-cream",
};

/** Class names for a button-styled element; shared with OrderButton. */
export function buttonClass(variant: Variant = "primary", extra = ""): string {
  return `${base} ${variants[variant]} ${extra}`;
}

export type ButtonVariant = Variant;

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
  children: ReactNode;
};

/** A link styled as a button. Every call to action on this site navigates, so it is always an <a>. */
export function ButtonLink({ variant = "primary", external, className = "", children, ...rest }: Props) {
  return (
    <a
      className={buttonClass(variant, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
