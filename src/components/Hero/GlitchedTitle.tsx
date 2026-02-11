"use client";

import { useEffect, useState } from "react";

import BasicText from "./BasicText";
import GlitchedText from "./GlitchedText";

type TitleState =
  | { type: "basic"; highlightString: string; additionalString?: string }
  | { type: "glitched"; text: string };

const TITLE_CONFIG = {
  speed: 200,
  states: [
    { type: "basic", highlightString: "t" },
    { type: "basic", highlightString: "th" },
    { type: "basic", highlightString: "the" },
    { type: "glitched", text: "the " },
    { type: "basic", highlightString: "the u" },
    { type: "basic", highlightString: "the un" },
    { type: "glitched", text: "the unf" },
    { type: "basic", highlightString: "the unfa" },
    { type: "basic", highlightString: "the unfai" },
    { type: "basic", highlightString: "the unfair" },
    { type: "glitched", text: "the unfair" },
    { type: "basic", highlightString: "the unfair", additionalString: "a" },
    { type: "basic", highlightString: "the unfair", additionalString: "ad" },
    { type: "glitched", text: "the unfair adv" },
    { type: "basic", highlightString: "the unfair", additionalString: "adva" },
    { type: "basic", highlightString: "the unfair", additionalString: "advan" },
    {
      type: "basic",
      highlightString: "the unfair",
      additionalString: "advant",
    },
    { type: "glitched", text: "the unfair advanta" },
    {
      type: "basic",
      highlightString: "the unfair",
      additionalString: "advantag",
    },
    {
      type: "basic",
      highlightString: "the unfair",
      additionalString: "advantage",
    },
    { type: "glitched", text: "the unfair advantage" },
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
        {state.type === "basic" ? (
          <BasicText
            highlightString={state.highlightString}
            additionalString={state.additionalString}
          />
        ) : (
          <GlitchedText text={state.text} />
        )}
      </h1>
    </div>
  );
}
