"use client";

import { useEffect, useRef, useState } from "react";

import CornerDecoration from "./CornerDecoration";
import { CornerDecorationColorVariant, CornerDecorationSize } from "@/types";
import { CTA_BUTTON_CONFIG } from "@/constants";
import { TitleStateType, GlitchVariant } from "@/types";

const lastIndex = CTA_BUTTON_CONFIG.states.length - 1;

export default function CTAButton() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const direction = useRef<"forward" | "backward" | null>(null);
  const state = CTA_BUTTON_CONFIG.states[currentIndex];

  useEffect(() => {
    if (direction.current === null) return;

    const atEnd =
      direction.current === "forward"
        ? currentIndex >= lastIndex
        : currentIndex <= 0;

    if (atEnd) {
      direction.current = null;
      return;
    }

    const timer = setTimeout(() => {
      setCurrentIndex((prev) =>
        direction.current === "forward" ? prev + 1 : prev - 1
      );
    }, CTA_BUTTON_CONFIG.speed);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  const handleMouseEnter = () => {
    direction.current = "forward";
    if (currentIndex === 0) {
      setCurrentIndex(1);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const handleMouseLeave = () => {
    direction.current = "backward";
    if (currentIndex === lastIndex) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <button
      type="button"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative cursor-pointer bg-dark-blur/20 w-[270px] md:w-[320px] py-3 backdrop-blur-sm"
    >
      <CornerDecoration
        colorVariant={CornerDecorationColorVariant.SPECIAL}
        size={CornerDecorationSize.LG}
      />
      <span className="flex h-[50px] items-center justify-center rounded-[10px] text-xl font-bold uppercase tracking-tight select-none">
        {state.type === TitleStateType.BASIC ? (
          <>
            {state.highlightString && (
              <span className="text-typo-active">{state.highlightString}</span>
            )}
            {state.additionalString && (
              <span className="text-typo-sec"> {state.additionalString}</span>
            )}
          </>
        ) : (
          <span className="relative inline-block">
            {(state.variant === undefined ||
              state.variant === GlitchVariant.DEFAULT ||
              state.variant === GlitchVariant.RED_ONLY) && (
              <span
                aria-hidden="true"
                className="absolute -inset-0.75 z-2 text-logo-left-wing-red"
              >
                {state.text}
              </span>
            )}
            {(state.variant === undefined ||
              state.variant === GlitchVariant.DEFAULT ||
              state.variant === GlitchVariant.BLUE_ONLY) && (
              <span
                aria-hidden="true"
                className="absolute inset-0.75 z-1 text-logo-right-wing-blue"
              >
                {state.text}
              </span>
            )}
            <span className="relative z-10 text-typo-active">{state.text}</span>
          </span>
        )}
      </span>
    </button>
  );
}
