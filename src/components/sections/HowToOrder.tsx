import type { CSSProperties } from "react";
import { brand } from "@/config/brand";
import { Reveal } from "@/components/motion/Reveal";
import { StitchRule } from "@/components/ui/StitchRule";
import { TableHeading } from "@/components/ui/TableHeading";

/** Each slip lies at its own slight angle on the table. */
const SLIP_ROT = [-1, 1, -0.8, 1.2];

/** How an order goes: four paper slips with dashed edges and big Bodoni numerals. */
export function HowToOrder() {
  const { steps, howToOrder } = brand;

  return (
    <section id="how-to-order" aria-labelledby="how-title" className="surface-light scroll-mt-4">
      <StitchRule />
      <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-14 md:py-[84px]">
        <TableHeading id="how-title" heading={howToOrder.heading} italic={howToOrder.headingItalic} note={howToOrder.note} />

        <ol className="mt-11 flex flex-wrap gap-6">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.09} className="min-w-0 flex-[1_1_240px]">
              <div
                className="tilt h-full border border-dashed border-green bg-card px-[26px] pb-[30px] pt-[26px]"
                style={{ "--rot": `${SLIP_ROT[i % SLIP_ROT.length]}deg` } as CSSProperties}
              >
                <span aria-hidden="true" className="block font-display text-[68px] leading-none">
                  {i + 1}
                </span>
                <h3 className="mt-2.5 font-display text-2xl">
                  <span className="sr-only">Step {i + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-2 leading-relaxed text-green">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
