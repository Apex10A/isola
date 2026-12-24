import { brand, instagramDmUrl } from "@/config/brand";
import { getPiece } from "@/config/pieces";

/**
 * What the visitor wants to order. "general" is the nav, hero and footer
 * button; "custom" is the bring-your-own-fabric button; "piece" comes from a
 * card or the piece page.
 */
export type OrderIntent =
  | { kind: "general" }
  | { kind: "custom" }
  | { kind: "piece"; pieceId: string; size?: string | null; fabric?: string | null };

/** Where the visitor is, read in the browser at click time so it works on any preview URL. */
export type PageLocation = { origin: string; href: string };

export function currentLocation(): PageLocation {
  return { origin: window.location.origin, href: window.location.href.split("#")[0] };
}

/**
 * Builds the message the visitor pastes into the DM. A piece order always
 * links to that piece's page, even when ordered from a card on the home page.
 */
export function buildOrderText(intent: OrderIntent, location: PageLocation): string {
  const pageUrl = location.href;
  const { order } = brand;

  if (intent.kind === "general") return `${order.generalMessage}\n\n${pageUrl}`;
  if (intent.kind === "custom") return `${order.customMessage}\n\n${pageUrl}`;

  const piece = getPiece(intent.pieceId);
  if (!piece) return `${order.generalMessage}\n\n${pageUrl}`;

  // With only one fabric there is nothing to choose, so name it anyway.
  const fabric = intent.fabric ?? (piece.fabrics.length === 1 ? piece.fabrics[0] : null);
  const size =
    intent.size === order.customSizeLabel
      ? `${order.customSizeLabel} (I will send them)`
      : (intent.size ?? "to confirm");

  return [
    order.greeting,
    `Piece: ${piece.name}`,
    `Fabric: ${fabric ?? "to confirm"}`,
    `Size: ${size}`,
    "",
    `${location.origin}/pieces/${piece.id}`,
  ].join("\n");
}

export { instagramDmUrl };

/** wa.me link with the message pre-filled, or null when no WhatsApp number is set. */
export function whatsappUrl(text: string): string | null {
  const number = brand.contact.whatsappNumber.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

/**
 * Copies text without waiting for anything first, so it can run inside the
 * click that also opens the DM in a new tab.
 *
 * 1. The textarea + execCommand route is synchronous, so it finishes before
 *    the new tab takes focus (the async Clipboard API can fail with
 *    "document is not focused" once that happens). It also works in in-app
 *    browsers such as Instagram's.
 * 2. If that fails, try navigator.clipboard as a fallback.
 */
export async function copyText(text: string): Promise<boolean> {
  if (copyWithTextarea(text)) return true;
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

function copyWithTextarea(text: string): boolean {
  const active = document.activeElement as HTMLElement | null;
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  // Off-screen, and 16px so iOS does not zoom in.
  ta.style.cssText = "position:fixed;top:0;left:-9999px;opacity:0;font-size:16px;";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length); // iOS needs an explicit range.
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(ta);
  active?.focus({ preventScroll: true });
  return ok;
}
