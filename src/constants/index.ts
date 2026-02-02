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
  NARROW: "min-w-[250px] flex-1",
  WIDE: "w-[780px] shrink-0",
};

export const CARD_BACKGROUNDS = {
  HFT_ENGINE: "/cards/hft-engine.webp",
  SMART_ROUTING: "/cards/smart-routing.webp",
  MEV_PROTECTION: "/cards/mev-protection.webp",
  LIMIT_ORDERS: "/cards/limit-orders.webp",
  COPY_TRADING: "/cards/copy-trading.webp",
  TELEGRAM_BOT: "/cards/telegram-bot.webp",
} as const;
