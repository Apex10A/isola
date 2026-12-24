"use client";

import type { MouseEvent } from "react";
import { brand } from "@/config/brand";
import { buttonClass, type ButtonVariant } from "@/components/ui/Button";
import { buildOrderText, currentLocation, whatsappUrl, type OrderIntent } from "@/lib/order";

/** Renders nothing unless brand.contact.whatsappNumber is set. WhatsApp allows a pre-filled message, so no copying is needed. */
export function WhatsAppButton({
  intent,
  variant = "outlineDark",
  className = "",
}: {
  intent: OrderIntent;
  variant?: ButtonVariant;
  className?: string;
}) {
  const baseUrl = whatsappUrl("");
  if (!baseUrl) return null;

  // Fill in the message at click time, when the page URL and choices are known.
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const url = whatsappUrl(buildOrderText(intent, currentLocation()));
    if (url) e.currentTarget.href = url;
  };

  return (
    <a
      href={baseUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={buttonClass(variant, className)}
    >
      {brand.order.whatsappLabel}
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </a>
  );
}
