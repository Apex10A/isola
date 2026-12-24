import type { CSSProperties } from "react";
import { brand } from "@/config/brand";
import { Parallax } from "@/components/motion/Parallax";
import { InView } from "@/components/motion/InView";
import { OrderButton } from "@/components/order/OrderButton";
import { Hand } from "@/components/ui/Hand";
import { Swatch } from "@/components/ui/Swatch";

const SWATCH_ROT = [-2, 1.5, -1];

/** Bring your own fabric: deep green, a mustard note, and three pinked swatches drifting gently on scroll. */
export function BringYourFabric() {
  const { note, heading, headingItalic, body, cta, swatches } = brand.ownFabric;

  return (
    <section id="your-fabric" aria-labelledby="your-fabric-title" className="surface-dark scroll-mt-4 overflow-x-clip bg-green-deep text-cream">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-5 py-20 md:px-14 md:py-[92px]">
        <InView className="min-w-0 flex-[1_1_380px]">
          <Hand rotate={-2} className="fade-up text-[30px] text-mustard md:text-[32px]">
            {note}
          </Hand>
          <h2 id="your-fabric-title" className="mt-2 font-display text-[clamp(46px,5.4vw,76px)] leading-none">
            <span className="block pb-[0.08em] [overflow-y:clip]">
              <span className="mask-rise block" style={{ "--d": "0.1s" } as CSSProperties}>
                {heading} <i>{headingItalic}</i>
              </span>
            </span>
          </h2>
          <div className="fade-up" style={{ "--d": "0.25s" } as CSSProperties}>
            <p className="mt-5 max-w-[460px] text-lg leading-relaxed text-muted-green">{body}</p>
            <OrderButton intent={{ kind: "custom" }} variant="primary" className="mt-7 px-7">
              {cta}
            </OrderButton>
          </div>
        </InView>

        <div className="flex min-w-0 flex-[1_1_420px] flex-wrap gap-[22px]">
          {swatches.map((s, i) => (
            <Parallax key={s.caption} max={12} className={`min-w-0 flex-[1_1_150px] ${i === 1 ? "sm:mt-[34px]" : ""}`}>
              <Swatch photo={s.photo} caption={s.caption} rot={SWATCH_ROT[i % SWATCH_ROT.length]} />
            </Parallax>
          ))}
        </div>
      </div>
    </section>
  );
}
