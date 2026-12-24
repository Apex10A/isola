import Link from "next/link";
import { brand } from "@/config/brand";
import { OrderButton } from "@/components/order/OrderButton";
import { WhatsAppButton } from "@/components/order/WhatsAppButton";
import { InView } from "@/components/motion/InView";
import { Hand } from "@/components/ui/Hand";
import { drawUnderline } from "@/components/ui/styles";
import { Wordmark } from "./Wordmark";
import type { CSSProperties } from "react";

/** Ink footer: the wordmark, the tagline as a mustard note, and the main order button. */
export function Footer() {
  return (
    <footer className="surface-dark bg-ink text-cream">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-x-12 gap-y-6 px-5 py-[52px] md:px-14">
        <InView>
          <div className="[overflow-y:clip] pb-[0.08em]">
            <div className="mask-rise">
              <Wordmark className="text-[30px]" />
            </div>
          </div>
          <div className="fade-up mt-1" style={{ "--d": "0.2s" } as CSSProperties}>
            <Hand className="text-2xl text-mustard">{brand.tagline}</Hand>
          </div>
        </InView>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <div className="flex flex-wrap gap-3">
            <OrderButton intent={{ kind: "general" }} variant="primary" className="px-7">
              {brand.footer.orderLabel}
            </OrderButton>
            <WhatsAppButton intent={{ kind: "general" }} variant="outlineLight" />
          </div>
          <Link href="/credits" className="inline-flex min-h-11 items-center text-xs text-muted-green transition-colors duration-300 hover:text-cream">
            <span className={drawUnderline}>Photo credits</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
