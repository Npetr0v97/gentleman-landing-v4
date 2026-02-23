import type { TitleState, CTAButtonState } from "@/types";
import { TitleStateType, GlitchVariant, CTATextVariant } from "@/types";
import { TITLE_AND_CTA_DELAY_IN_MILLISECONDS } from "./animations";

export const TITLE_CONFIG = {
  speed: TITLE_AND_CTA_DELAY_IN_MILLISECONDS,
  states: [
    { type: TitleStateType.BASIC, additionalString: "x" },
    { type: TitleStateType.BASIC, additionalString: "xv" },
    { type: TitleStateType.BASIC, additionalString: "~v2" },
    { type: TitleStateType.BASIC, additionalString: "sk2-" },
    { type: TitleStateType.BASIC, additionalString: "ǎrp-w" },
    { type: TitleStateType.BASIC, additionalString: "uyć<wq" },
    {
      type: TitleStateType.BASIC,
      highlightString: "T",
      additionalString: "ixětqr",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "Th",
      additionalString: "aobqr7",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The",
      additionalString: "tra8w7o",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The ",
      additionalString: "xzqy4os",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The U",
      additionalString: "naog2s9",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The Un",
      additionalString: "3aoq69x",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The Unfa",
      additionalString: "nazytx8",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The Unfai",
      additionalString: "sqlopt2",
    },
    { type: TitleStateType.BASIC, highlightString: "The Unfair. |" },
    { type: TitleStateType.BASIC, highlightString: "The Unfair." },
    { type: TitleStateType.BASIC, highlightString: "The Unfair. |" },
    { type: TitleStateType.BASIC, highlightString: "The Unfair" },
    { type: TitleStateType.GLITCHED, text: "The Unfair Adv xžer" },
    {
      type: TitleStateType.BASIC,
      highlightString: "The Unfair Adva ",
      additionalString: "Prhyrtq10",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The Unfair Advant",
      additionalString: "10110",
    },
    {
      type: TitleStateType.BASIC,
      highlightString: "The Unfair Advanta",
      additionalString: "qky",
    },
    { type: TitleStateType.BASIC, highlightString: "The Unfair Advantage" },
    {
      type: TitleStateType.GLITCHED,
      text: "The Unfair Advantage",
      variant: GlitchVariant.RED_ONLY,
    },
    {
      type: TitleStateType.GLITCHED,
      text: "The Unfair Advantage",
      variant: GlitchVariant.BLUE_ONLY,
    },
    { type: TitleStateType.BASIC, highlightString: "The Unfair Advantage" },
  ] as TitleState[],
};

export const CTA_TEXT_VARIANT_CLASSES: Record<CTATextVariant, string> = {
  [CTATextVariant.ACTIVE]: "text-typo-active",
  [CTATextVariant.SEC]: "text-typo-sec",
  [CTATextVariant.SPECIAL]: "text-typo-special-case",
};

export const CTA_BUTTON_CONFIG = {
  speed: TITLE_AND_CTA_DELAY_IN_MILLISECONDS,
  states: [
    {
      type: TitleStateType.BASIC,
      text: "start now",
      variant: CTATextVariant.SEC,
    },
    { type: TitleStateType.GLITCHED, text: "xżeqťn" },
    {
      type: TitleStateType.BASIC,
      text: "erxq",
      variant: CTATextVariant.ACTIVE,
    },
    {
      type: TitleStateType.BASIC,
      text: "erxqub",
      variant: CTATextVariant.ACTIVE,
    },
    {
      type: TitleStateType.BASIC,
      text: "launch app",
      variant: CTATextVariant.SPECIAL,
    },
  ] as CTAButtonState[],
};
