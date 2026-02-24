"use client";

import { useEffect, useState } from "react";

import { TITLE_CONFIG } from "@/constants";
import { TitleStateType, GlitchVariant } from "@/types";

export default function GlitchedTitle() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const state = TITLE_CONFIG.states[currentIndex];

  useEffect(() => {
    if (currentIndex >= TITLE_CONFIG.states.length - 1) return;

    const timer = setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, TITLE_CONFIG.speed);

    return () => clearTimeout(timer);
  }, [currentIndex]);

  return (
    <div className="relative select-none">
      <h1 className="font-sans font-bold text-[36px] md:text-[64px] lg:text-[64px] leading-[1.45] tracking-tight text-nowrap">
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
      </h1>
    </div>
  );
}
