import type { CardHeight, CardWidth, Corner } from "@/types";

export const CORNER_POSITION_CLASSES: Record<Corner, string> = {
  "top-left": "top-0 left-0",
  "top-right": "top-0 right-0",
  "bottom-left": "bottom-0 left-0",
  "bottom-right": "bottom-0 right-0",
};

export const CORNER_BORDER_CLASSES: Record<Corner, string> = {
  "top-left": "border-t border-l",
  "top-right": "border-t border-r",
  "bottom-left": "border-b border-l",
  "bottom-right": "border-b border-r",
};

export const CARD_HEIGHT_CLASSES: Record<CardHeight, string> = {
  TALL: "h-[360px]",
  SHORT: "h-[280px]",
};

export const CARD_WIDTH_CLASSES: Record<CardWidth, string> = {
  NARROW: "w-full lg:min-w-[250px] lg:w-auto lg:flex-1",
  WIDE: "w-full lg:w-[780px] lg:flex-none",
};

export const CARD_BACKGROUNDS = {
  HFT_ENGINE: "/cards/mock-card-image.png",
  SMART_ROUTING: "/cards/mock-card-image.png",
  MEV_PROTECTION: "/cards/mock-card-image.png",
  LIMIT_ORDERS: "/cards/mock-card-image.png",
  COPY_TRADING: "/cards/mock-card-image.png",
  TELEGRAM_BOT: "/cards/mock-card-image.png",
} as const;
