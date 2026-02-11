import type { TitleState } from "@/types";
import { TitleStateType, GlitchVariant } from "@/types";

const DELAY_IN_MILLISECONDS = 100;

export const TITLE_CONFIG = {
  speed: DELAY_IN_MILLISECONDS,
  states: [
    { type: TitleStateType.BASIC, additionalString: "x" },
    { type: TitleStateType.BASIC, additionalString: "xv" },
    { type: TitleStateType.BASIC, additionalString: "~v2" },
    { type: TitleStateType.BASIC, additionalString: "sk2-" },
    { type: TitleStateType.BASIC, additionalString: "ǎrp-w" },
    { type: TitleStateType.BASIC, additionalString: "uyć<wq" },
    {
      type: TitleStateType.BASIC,
      highlightString: "t",
      additionalString: "ixětqr",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "th",
      additionalString: "aobqr7",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "the",
      additionalString: "tra8w7o",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "the ",
      additionalString: "xzqy4os",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "the u",
      additionalString: "naog2s9",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "the un",
      additionalString: "3aoq69x",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "the unfa",
      additionalString: "nazytx8",
    },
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
    {
      type: TitleStateType.GLITCHED,
      text: "the unfair advantage",
      variant: GlitchVariant.RED_ONLY,
    },
    {
      type: TitleStateType.GLITCHED,
      text: "the unfair advantage",
      variant: GlitchVariant.BLUE_ONLY,
    },
    { type: TitleStateType.BASIC, highlightString: "the unfair advantage" },
  ] as TitleState[],
};

export const CTA_BUTTON_CONFIG = {
  speed: DELAY_IN_MILLISECONDS,
  states: [
    { type: TitleStateType.BASIC, highlightString: "start now" },
    { type: TitleStateType.GLITCHED, text: "xżeqťn" },
    { type: TitleStateType.BASIC, additionalString: "erxq" },
    { type: TitleStateType.BASIC, additionalString: "erxqub" },
    { type: TitleStateType.BASIC, highlightString: "launch app" },
  ] as TitleState[],
};
