import { brand } from "@/config/brand";
import { Reveal } from "@/components/motion/Reveal";
import { StitchRule } from "@/components/ui/StitchRule";
import { TableHeading } from "@/components/ui/TableHeading";

/** Good to know: four card-paper notes with a mustard edge. Answers are placeholders until the owner fills them in. */
export function GoodToKnow() {
  const { heading, headingItalic, items } = brand.goodToKnow;

  return (
    <section id="faq" aria-labelledby="faq-title" className="surface-light scroll-mt-4">
      <StitchRule />
      <div className="mx-auto max-w-[1280px] px-5 pb-24 pt-16 md:px-14 md:pt-[84px]">
        <TableHeading id="faq-title" heading={heading} italic={headingItalic} />
        <ul className="mt-10 flex flex-wrap gap-6">
          {items.map((item, i) => (
            <Reveal as="li" key={item.q} delay={i * 0.08} className="min-w-0 flex-[1_1_440px]">
              <div className="h-full border-l-[6px] border-mustard bg-card px-7 py-6">
                <h3 className="font-display text-2xl">{item.q}</h3>
                <p className="mt-2 leading-relaxed text-green">{item.a}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
