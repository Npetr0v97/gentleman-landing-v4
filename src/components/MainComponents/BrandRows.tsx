"use client";

import BrandButton from "./BrandButton";
import type { BrandItem } from "./BrandButton";

interface BrandRowsProps {
  items: BrandItem[];
  movesForward?: boolean;
}

export default function BrandRows({
  items,
  movesForward = true,
}: BrandRowsProps) {
  const direction = movesForward
    ? "animate-marquee"
    : "animate-marquee-reverse";

  return (
    <div className="overflow-hidden">
      <div className={`flex w-max gap-4 ${direction}`}>
        {items.map((item) => (
          <BrandButton key={item.label} {...item} />
        ))}
        {items.map((item) => (
          <BrandButton key={`dup-${item.label}`} {...item} />
        ))}
      </div>
    </div>
  );
}
