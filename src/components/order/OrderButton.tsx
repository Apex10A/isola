"use client";

import type { ReactNode } from "react";
import { brand } from "@/config/brand";
import { buttonClass, type ButtonVariant } from "@/components/ui/Button";
import { buildOrderText, copyText, currentLocation, instagramDmUrl, type OrderIntent } from "@/lib/order";
import { useToast } from "./ToastProvider";

type Props = {
  intent: OrderIntent;
  /** Button look. Leave out and pass className for a custom look (e.g. the card's text link). */
  variant?: ButtonVariant;
  className?: string;
  children?: ReactNode;
  /** Extra words for screen readers, e.g. the piece name. */
  srContext?: string;
};

/**
 * Instagram does not allow a pre-filled DM, so this copies the order text and
 * opens the DM. It is a real link: the copy runs inside the click without
 * blocking it, so the browser opens the DM as a normal new tab (no popup
 * blocker), and it still works with middle-click or without JavaScript.
 */
export function OrderButton({ intent, variant, className = "", children, srContext }: Props) {
  const toast = useToast();

  const onClick = () => {
    const text = buildOrderText(intent, currentLocation());
    void copyText(text).then((ok) =>
      toast(
        ok
          ? { kind: "success", message: brand.order.copiedToast }
          : { kind: "fallback", message: "Could not copy automatically. Copy this and paste it in the DM:", text },
      ),
    );
  };

  return (
    <a
      href={instagramDmUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={variant ? buttonClass(variant, className) : className}
    >
      {children ?? brand.piecesSection.orderLabel}
      <span className="sr-only">
        {srContext ? `for ${srContext} ` : ""}(copies your order text and opens Instagram in a new tab)
      </span>
    </a>
  );
}
