"use client";

import { useEffect, useRef, useState } from "react";
import BrandButton from "./BrandButton";
import type { BrandItem } from "./BrandButton";

const ITEM_STRIDE = 203; // 187px button + 16px gap
const PIXELS_PER_SECOND = 60;

interface BrandRowsProps {
  items: BrandItem[];
  movesForward?: boolean;
}

export default function BrandRows({
  items,
  movesForward = true,
}: BrandRowsProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [copies, setCopies] = useState(2);
  const copyWidth = items.length * ITEM_STRIDE;
  const duration = copyWidth / PIXELS_PER_SECOND;
  const direction = movesForward ? "animate-marquee" : "animate-marquee-reverse";

  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;
      const needed = Math.ceil(containerRef.current.offsetWidth / copyWidth) + 1;
      setCopies(Math.max(2, needed));
    };
    update();
    const ro = new ResizeObserver(update);
    if (containerRef.current) ro.observe(containerRef.current);
    return () => ro.disconnect();
  }, [copyWidth]);

  return (
    <div ref={containerRef} className="overflow-hidden">
      <div
        className={`flex w-max ${direction}`}
        style={{ "--copy-width": `${copyWidth}px`, animationDuration: `${duration}s` } as React.CSSProperties}
      >
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} className="flex gap-4 pr-4">
            {items.map((item) => (
              <BrandButton key={item.label} {...item} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
