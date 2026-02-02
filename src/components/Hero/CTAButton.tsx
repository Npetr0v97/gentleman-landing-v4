"use client";

import { useState } from "react";

import { CornerDecoration } from "@/components/shared";
import { CornerDecorationVariant } from "@/types";

export default function CTAButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      type="button"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative cursor-pointer bg-dark-blur/20 px-[60px] py-3 backdrop-blur-sm"
    >
      {/* Corner decorations */}
      <CornerDecoration corner="top-left" variant={CornerDecorationVariant.SPECIAL} />
      <CornerDecoration corner="top-right" variant={CornerDecorationVariant.SPECIAL} />
      <CornerDecoration corner="bottom-left" variant={CornerDecorationVariant.SPECIAL} />
      <CornerDecoration corner="bottom-right" variant={CornerDecorationVariant.SPECIAL} />
      <span
        className={`flex h-[50px] w-[207px] items-center justify-center rounded-[10px] text-xl font-bold uppercase tracking-tight transition-colors ${
          isHovered ? "text-typo-special-case" : "text-typo-kicker"
        }`}
      >
        {isHovered ? "launch app" : "start now"}
      </span>
    </button>
  );
}
