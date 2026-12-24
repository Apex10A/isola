import { useId } from "react";
import { brand } from "@/config/brand";
import { OrderButton } from "@/components/order/OrderButton";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Print } from "@/components/ui/Print";
import { Tape } from "@/components/ui/Tape";
import { Hand } from "@/components/ui/Hand";
import { DrawnSvg } from "@/components/ui/DrawnSvg";
import { InView } from "@/components/motion/InView";

/** The sewing-pattern piece behind the print: a bodice front with a grainline arrow. */
const PATTERN = "M60 20 C 100 70, 170 70, 210 20 L 280 70 L 262 360 L 40 360 L 20 70 L 60 20";

/**
 * Hero on the tailor's table. Left: a handwritten note with a drawn arrow pointing
 * at the headline, the copy and two buttons. Right: the portrait as a taped-down
 * print over a dashed pattern piece, with a dimension line down its left side.
 * The headline rises out of a mask line by line and the print settles onto the
 * table on load (CSS, so it starts before JavaScript); the drawings draw in.
 */
export function Hero() {
  const { headline, headlineItalicLine, hero } = brand;
  const maskId = useId();

  return (
    <section aria-labelledby="hero-title" className="surface-light relative overflow-x-clip">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-5 pb-24 pt-12 md:px-14 md:pt-[72px]">
        {/* Copy */}
        <div className="relative min-w-0 flex-[1_1_400px]">
          <div className="flex items-end gap-1.5">
            <Hand rotate={-3} className="anim-fade text-[26px] text-green sm:text-[30px]">
              {hero.note}
            </Hand>
            <DrawnSvg width="90" height="56" viewBox="0 0 90 56" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="shrink-0 text-green">
              <path className="draw-path" pathLength={1} d="M4 6 C 30 4, 60 14, 78 44" />
              <path className="draw-path" pathLength={1} style={{ "--d": "0.7s" } as React.CSSProperties} d="M66 38 L 79 46 L 82 31" />
            </DrawnSvg>
          </div>

          <h1 id="hero-title" className="mt-2.5 font-display text-[clamp(64px,9vw,118px)] leading-[0.95]">
            {headline.map((line, i) => (
              <span key={line}>
                <span className="block pb-[0.06em] [overflow-y:clip]">
                  <span
                    className={`anim-rise block ${i === headlineItalicLine ? "italic" : ""}`}
                    style={{ animationDelay: `${0.1 + i * 0.12}s` }}
                  >
                    {line}
                  </span>
                </span>
                {i < headline.length - 1 ? " " : null}
              </span>
            ))}
          </h1>

          <div className="anim-fade" style={{ animationDelay: "0.45s" }}>
            <p className="mt-6 max-w-[460px] text-lg leading-relaxed text-green md:text-[19px]">{brand.positioning}</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <ButtonLink variant="green" href={hero.primaryHref} className="px-7">
                {hero.primaryCta}
              </ButtonLink>
              <OrderButton intent={{ kind: "general" }} variant="outlineDark" className="px-7">
                {hero.secondaryCta}
              </OrderButton>
            </div>
          </div>
        </div>

        {/* The print, its pattern piece and the dimension line */}
        <div className="relative mx-auto mb-10 mt-5 w-full max-w-[430px] flex-[0_1_430px] lg:max-w-[370px] lg:flex-[0_1_370px] xl:max-w-[430px] xl:flex-[0_1_430px]">
          <DrawnSvg
            width="300"
            height="380"
            viewBox="0 0 300 380"
            fill="none"
            className="pointer-events-none absolute -bottom-[70px] -right-[70px] hidden text-green sm:block"
          >
            <defs>
              <mask id={maskId} maskUnits="userSpaceOnUse">
                <path className="draw-path" pathLength={1} d={PATTERN} stroke="#fff" strokeWidth="8" fill="none" />
              </mask>
            </defs>
            <path d={PATTERN} fill="var(--color-cream)" fillOpacity="0.6" />
            <path d={PATTERN} stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" mask={`url(#${maskId})`} />
            <path className="draw-path" pathLength={1} style={{ "--d": "0.9s" } as React.CSSProperties} d="M150 120 L 150 320 M142 132 L150 118 L158 132 M142 308 L150 322 L158 308" stroke="currentColor" strokeWidth="2" />
          </DrawnSvg>
          <Print
            rot={2}
            frame="hero"
            className="print-settle"
            paperClassName="shadow-[0_14px_30px_rgb(23_32_26/0.2)]"
            over={<Tape left="34%" angle={-5} width={120} className="tape-late -top-4 h-[30px]" />}
          >
            <Photo photo={hero.photo} preload sizes="(min-width: 640px) 402px, 90vw" className="aspect-[4/5] w-full" label={false} />
            <Hand className="absolute bottom-2.5 left-[18px] text-[26px] text-ink sm:text-[28px]">{hero.caption}</Hand>
          </Print>

          {/* Over the pattern piece, beside the print's corner. */}
          <span className="absolute -bottom-12 -right-4 hidden sm:block xl:-right-[72px]">
            <Hand rotate={-4} className="text-2xl text-green">
              {hero.patternNote}
            </Hand>
          </span>

          {/* Dimension line, shoulder to hem: end ticks, then the line drawing down between them. */}
          <InView className="absolute -left-[52px] top-[8%] hidden h-[80%] w-[18px] sm:block lg:hidden xl:block">
            <span aria-hidden="true" className="absolute left-0 top-0 h-0.5 w-full bg-ink" />
            <span aria-hidden="true" className="draw-y absolute left-2 top-0 h-full w-0.5 bg-ink" />
            <span aria-hidden="true" className="absolute bottom-0 left-0 h-0.5 w-full bg-ink" />
            <Hand className="absolute -left-11 top-1/2 whitespace-nowrap text-[22px] text-ink [writing-mode:vertical-rl] [transform:translateY(-50%)_rotate(180deg)]">
              {hero.dimension}
            </Hand>
          </InView>
        </div>
      </div>
    </section>
  );
}
