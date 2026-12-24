"use client";

import { useState } from "react";
import { brand } from "@/config/brand";
import type { Piece } from "@/config/pieces";
import { OrderButton } from "@/components/order/OrderButton";
import { WhatsAppButton } from "@/components/order/WhatsAppButton";
import { OptionGroup, asGroup, type OptionSet } from "./OptionGroup";

export function OrderPanel({ piece }: { piece: Piece }) {
  const { order } = brand;
  const [size, setSize] = useState<string | null>(null);
  const [fabric, setFabric] = useState<string | null>(piece.fabrics.length === 1 ? piece.fabrics[0] : null);
  const intent = { kind: "piece" as const, pieceId: piece.id, size, fabric };
  // Ready sizes in labelled rows ("Women's ready sizes": 6, 8 ...), then custom measurements.
  // The chosen value names the row, e.g. "Women's 12", so the order text is unambiguous.
  const sizeGroups: OptionSet[] = [
    ...piece.sizes.map((g) => ({ label: g.label, options: g.sizes.map((s) => ({ value: `${g.short} ${s}`, label: s })) })),
    ...asGroup([order.customSizeLabel]).map((g) => ({ ...g, label: "Or" })),
  ];

  return (
    <div className="flex flex-col gap-7">
      {piece.fabrics.length > 1 ? (
        <OptionGroup legend={order.fabricLegend} groups={asGroup(piece.fabrics)} value={fabric} onChange={setFabric} />
      ) : null}

      <OptionGroup
        legend={order.sizeLegend}
        groups={sizeGroups}
        value={size}
        onChange={setSize}
      />

      <div className="flex flex-col gap-3">
        <OrderButton intent={intent} variant="primary" className="w-full" srContext={piece.name} />
        <WhatsAppButton intent={intent} className="w-full" />
        <p className="text-sm leading-relaxed text-muted-cream">{order.howItWorks}</p>
      </div>
    </div>
  );
}
