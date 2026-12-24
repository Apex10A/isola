import { brand } from "@/config/brand";

/** Thin notice that this is a concept. Set brand.conceptNotice to "" to remove it. */
export function ConceptBar() {
  if (!brand.conceptNotice) return null;
  return (
    <aside aria-label="Concept notice" className="surface-dark bg-ink px-5 py-2 text-center text-xs tracking-wide text-cream">
      <p>{brand.conceptNotice}</p>
    </aside>
  );
}
