"use client";

import { useState } from "react";

import CornerDecoration from "./CornerDecoration";
import { CornerDecorationColorVariant, CornerDecorationSize } from "@/types";

interface CTAButtonProps {
  text?: string;
}

export default function CTAButton({ text = "start now" }: CTAButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      type="button"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative cursor-pointer bg-dark-blur/20 w-[270px] md:w-[320px] py-3 backdrop-blur-sm"
    >
      <CornerDecoration
        colorVariant={CornerDecorationColorVariant.SPECIAL}
        size={CornerDecorationSize.LG}
      />
      <span
        className={`flex h-[50px] items-center justify-center rounded-[10px] text-xl font-bold uppercase tracking-tight transition-colors ${
          isHovered ? "text-typo-special-case" : "text-typo-kicker"
        }`}
      >
        {isHovered ? "launch app" : text}
      </span>
    </button>
  );
}
