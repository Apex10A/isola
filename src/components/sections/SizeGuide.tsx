import { brand } from "@/config/brand";
import { Reveal } from "@/components/motion/Reveal";
import { OrderButton } from "@/components/order/OrderButton";
import { TableHeading } from "@/components/ui/TableHeading";

/** The table's header row is a strip of measuring tape: mustard with minor ticks along its bottom edge. */
const tapeHeader = {
  backgroundImage: "repeating-linear-gradient(90deg, var(--color-ink) 0 1px, transparent 1px 10px)",
  backgroundSize: "100% 9px",
  backgroundRepeat: "repeat-x",
  backgroundPosition: "0 100%",
};

/**
 * Size guide: the owner's ready sizes (women's and men's) as card-paper tables with
 * a measuring-tape header, measurements as [__] until she shares them; then custom
 * sizing with the measurements to send.
 */
export function SizeGuide() {
  const { heading, headingItalic, note, intro, columns, readySizes, customHeading, customIntro, measurements, photoTip, cta } = brand.sizeGuide;

  return (
    <section id="size-guide" aria-labelledby="size-title" className="surface-light scroll-mt-4">
      <div className="mx-auto flex max-w-[1280px] flex-wrap gap-12 px-5 py-20 md:px-14 md:py-[92px]">
        <div className="min-w-0 flex-[1_1_300px]">
          <TableHeading id="size-title" heading={heading} italic={headingItalic} note={note} className="flex-col items-start" />
          <p className="mt-6 max-w-sm leading-relaxed text-green">{intro}</p>

          <div className="mt-10">
            <h3 className="font-display text-3xl">{customHeading}</h3>
            <p className="mt-2 leading-relaxed text-green">{customIntro}</p>
            <ol className="mt-4 border-t border-dashed border-green">
              {measurements.map((m, i) => (
                <li key={m} className="flex items-baseline gap-4 border-b border-dashed border-green py-3">
                  <span aria-hidden="true" className="w-6 text-sm text-green">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl">{m}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 font-display text-xl italic leading-snug">{photoTip}</p>
            <OrderButton intent={{ kind: "general" }} variant="green" className="mt-6 px-7">
              {cta}
            </OrderButton>
          </div>
        </div>

        <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-10">
          {readySizes.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.1}>
              <h3 id={`sizes-${gi}`} className="mb-3 text-sm font-medium uppercase tracking-[0.16em] text-green">
                {group.label}
              </h3>
              {/* relative: keeps the absolutely positioned sr-only labels inside the scroll box. */}
              <div className="relative overflow-x-auto" role="region" aria-labelledby={`sizes-${gi}`} tabIndex={0}>
                <table className="w-full min-w-[440px] border border-ink bg-card text-left">
                  <thead>
                    <tr className="border-b-2 border-ink bg-mustard" style={tapeHeader}>
                      {columns.map((c) => (
                        <th key={c} scope="col" className="px-[18px] pb-5 pt-3.5 text-[15px] font-medium">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {group.sizes.map((size) => (
                      <tr key={size} className="border-b border-dashed border-green last:border-b-0">
                        <th scope="row" className="px-[18px] py-3 font-display text-lg font-normal">
                          {group.short} {size}
                        </th>
                        {columns.slice(1).map((c) => (
                          <td key={c} className="px-[18px] py-3 text-green">
                            <span aria-hidden="true">[__]</span>
                            <span className="sr-only">to be confirmed</span>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
