"use client";

import { useEffect, useState } from "react";

import BasicText from "./BasicText";
import GlitchedText from "./GlitchedText";
import { TitleStateType } from "@/types";
import type { TitleState } from "@/types";

const TITLE_CONFIG = {
  speed: 100,
  states: [
    { type: TitleStateType.BASIC, additionalString: "x" },
    { type: TitleStateType.BASIC, additionalString: "xv" },
    { type: TitleStateType.BASIC, additionalString: "~v2" },
    { type: TitleStateType.BASIC, additionalString: "sk2-" },
    { type: TitleStateType.BASIC, additionalString: "ǎrp-w" },
    { type: TitleStateType.BASIC, additionalString: "uyć<wq" },
    { type: TitleStateType.BASIC, highlightString: "t", additionalString: "ixětqr" },
    { type: TitleStateType.BASIC, highlightString: "th", additionalString: "aobqr7" },
    { type: TitleStateType.BASIC, highlightString: "the", additionalString: "tra8w7o" },
    { type: TitleStateType.BASIC, highlightString: "the ", additionalString: "xzqy4os" },
    { type: TitleStateType.BASIC, highlightString: "the u", additionalString: "naog2s9" },
    { type: TitleStateType.BASIC, highlightString: "the un", additionalString: "3aoq69x" },
    { type: TitleStateType.BASIC, highlightString: "the unfa", additionalString: "nazytx8" },
    {
      type: TitleStateType.BASIC,
      highlightString: "the unfai",
      additionalString: "sqlopt2",
    },
    { type: TitleStateType.BASIC, highlightString: "the unfair. |" },
    { type: TitleStateType.BASIC, highlightString: "the unfair." },
    { type: TitleStateType.BASIC, highlightString: "the unfair. |" },
    { type: TitleStateType.BASIC, highlightString: "the unfair" },
    { type: TitleStateType.GLITCHED, text: "the unfair adv xžer" },
    {
      type: TitleStateType.BASIC,
      highlightString: "the unfair adva ",
      additionalString: "Prhyrtq10",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "the unfair advant",
      additionalString: "10110",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "the unfair advanta",
      additionalString: "qky",
    },
    { type: TitleStateType.BASIC, highlightString: "the unfair advantage" },
    { type: TitleStateType.GLITCHED, text: "the unfair advantage" },
    { type: TitleStateType.GLITCHED, text: "the unfair advantage" },
    { type: TitleStateType.BASIC, highlightString: "the unfair advantage" },
  ] as TitleState[],
};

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
      <h1 className="font-fyodor text-[40px] md:text-[48px] lg:text-[64px] leading-[1.45] tracking-tight text-nowrap">
        {state.type === TitleStateType.BASIC ? (
          <BasicText
            highlightString={state.highlightString}
            additionalString={state.additionalString}
          />
        ) : (
          <GlitchedText text={state.text} variant={state.variant} />
        )}
      </h1>
    </div>
  );
}
