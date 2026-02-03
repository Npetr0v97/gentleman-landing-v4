import type { CardHeight, CardWidth, Corner, CornerDecorationColorVariant, CornerDecorationSize } from "@/types";

export const CORNERS: Corner[] = ["top-left", "top-right", "bottom-left", "bottom-right"];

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

export const CORNER_BORDER_BOLD_CLASSES: Record<Corner, string> = {
  "top-left": "border-t-2 border-l-2",
  "top-right": "border-t-2 border-r-2",
  "bottom-left": "border-b-2 border-l-2",
  "bottom-right": "border-b-2 border-r-2",
};

export const CORNER_DECORATION_COLOR_CLASSES: Record<CornerDecorationColorVariant, string> = {
  DEFAULT: "border-active-stroke-1",
  SPECIAL: "border-typo-special-case",
};

export const CORNER_DECORATION_SIZE_CLASSES: Record<CornerDecorationSize, string> = {
  SM: "h-[9px] w-[10px]",
  LG: "h-[18px] w-[18px]",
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

const MOCK_BRAND_ICON = "/brands/mock-brand-image.svg";

export const BRAND_ITEMS = [
  { label: "Solana", icon: MOCK_BRAND_ICON },
  { label: "Ethereum", icon: MOCK_BRAND_ICON },
  { label: "Base", icon: MOCK_BRAND_ICON },
  { label: "BNB", icon: MOCK_BRAND_ICON },
  { label: "Moonshot", icon: MOCK_BRAND_ICON },
  { label: "Mayhem", icon: MOCK_BRAND_ICON },
  { label: "Bonk", icon: MOCK_BRAND_ICON },
  { label: "Believe", icon: MOCK_BRAND_ICON },
  { label: "Soar", icon: MOCK_BRAND_ICON },
] as const;
