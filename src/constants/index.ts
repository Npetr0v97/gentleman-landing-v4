import type { LucideIcon } from "lucide-react";
import { Archive, ChartLine, ShoppingCart, Tag } from "lucide-react";
import dynamic from "next/dynamic";

import type { Tab } from "@/components/main-components/order-types-section/Navigation";
import type {
  Corner,
  CornerDecorationColorVariant,
  CornerDecorationSize,
} from "@/types";

export const CORNERS: Corner[] = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
];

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

export const CORNER_DECORATION_COLOR_CLASSES: Record<
  CornerDecorationColorVariant,
  string
> = {
  DEFAULT: "border-active-stroke-1",
  SPECIAL: "border-typo-special-case",
};

export const CORNER_DECORATION_SIZE_CLASSES: Record<
  CornerDecorationSize,
  string
> = {
  SM: "h-[9px] w-[10px]",
  LG: "h-[18px] w-[18px]",
};

export const CARD_BACKGROUNDS = {
  // FirstRow
  BLOCKS_AHEAD: {
    src: "/cards/latency.webp",
    imageOffset: { base: -30, md: 44, lg: 33 },
    imageClassName: "scale-[1.45] md:scale-100",
  },
  MARKET_LIMIT_CUSTOM: {
    src: "/cards/orders.webp",
    imageOffset: { base: 50, md: 130, lg: 90 },
    imageClassName: "scale-[1.05] md:scale-100",
  },
  // SecondRow
  FIRST_IN: {
    src: "/cards/cut.webp",
    imageOffset: { base: 50, md: 88, lg: 70 },
  },
  SEE_THE_FULL_PICTURE: {
    src: "/cards/magnifying-glass.webp",
    imageOffset: { base: 5, md: 113, lg: 90 },
    imageClassName: "scale-[1.25] md:scale-100",
  },
  // ThirdRow
  TRADE_WITHOUT_GETTING_HUNTED: {
    src: "/cards/mev.webp",
    imageOffset: { base: 50, md: 260, lg: 130 },
  },
  YOUR_STRATEGY: {
    src: "/cards/strategy.webp",
    imageOffset: { base: -30, md: 50, lg: 40 },
    imageClassName: "scale-[1.25] md:scale-100",
  },
  // FourthRow
  LEVERAGE_ON_CHAIN: {
    src: "/cards/hyper.webp",
    imageOffset: { base: -30, md: 13, lg: 10 },
    imageClassName: "scale-[1.15] md:scale-100",
  },
  ONE_TERMINAL: {
    src: "/cards/chain-selector.webp",
    imageOffset: { base: 10, md: 88, lg: 70 },
  },
} satisfies Record<string, import("@/types").CardBackground>;

const brandIcon = (name: string) => ({
  icon: `/brands/default-state/${name}.svg`,
  hoverIcon: `/brands/hovered/${name}.svg`,
});

export const CHAIN_ITEMS = [
  {
    label: "Solana",
    ...brandIcon("solana"),
    textClassName: "text-solana-hover",
  },
  {
    label: "Ethereum",
    ...brandIcon("ethereum"),
    textClassName: "group-hover:text-[#627EEA]",
  },
  {
    label: "Base",
    ...brandIcon("base"),
    textClassName: "group-hover:text-[#0052FF]",
  },
  {
    label: "Bsc",
    ...brandIcon("binance"),
    textClassName: "group-hover:text-[#F3BA2F]",
  },
];

export const DEX_ITEMS = [
  { label: "Moonshot", ...brandIcon("moonshot") },
  { label: "Daosfun", ...brandIcon("daosfun") },
  { label: "Mayhem", ...brandIcon("mayhem") },
  { label: "Bonk", ...brandIcon("bonk") },
  { label: "Believe", ...brandIcon("believe") },
  { label: "Soar", ...brandIcon("soar") },
  { label: "Candle", ...brandIcon("candle") },
  { label: "Moonit", ...brandIcon("moonit") },
  { label: "Jupiter Studio", ...brandIcon("jupstudio") },
  { label: "Bags", ...brandIcon("bags") },
  { label: "Heaven", ...brandIcon("heaven") },
  { label: "Boop", ...brandIcon("boop") },
  { label: "Dynamic BC", ...brandIcon("dynamicbc") },
  { label: "Launchlab", ...brandIcon("launchlab") },
  { label: "Wavebreak", ...brandIcon("wavebreak") },
  { label: "Sugar", ...brandIcon("sugar") },
];

export const TAB_COMPONENTS: Record<Tab, React.ComponentType> = {
  "PRO Order Types": dynamic(() => import("@/components/main-components/order-types-section/tabs/ProOrderTypes")),
  "Granular Trading": dynamic(() => import("@/components/main-components/order-types-section/tabs/GranularTrading")),
  "Token Discovery": dynamic(() => import("@/components/main-components/order-types-section/tabs/TokenDiscovery")),
  Tracking: dynamic(() => import("@/components/main-components/order-types-section/tabs/Tracking")),
  "Copy Trading": dynamic(() => import("@/components/main-components/order-types-section/tabs/CopyTrading")),
  Analytics: dynamic(() => import("@/components/main-components/order-types-section/tabs/Analytics")),
};

export const TAB_BACKGROUNDS: Record<Tab, string> = {
  "PRO Order Types": "/tabs/ProOrderTypes.webp",
  "Granular Trading": "/tabs/GranularTrading.webp",
  "Token Discovery": "/tabs/TokenDiscovery.webp",
  Tracking: "/tabs/Tracking.webp",
  "Copy Trading": "/tabs/CopyTrading.webp",
  Analytics: "/tabs/Analytics.webp",
};

// ProOrderDemoForm constants
export const TIME_PERIODS = ["5m", "1h", "6h", "24h"] as const;
export const PRESETS = ["P1", "P2", "P3"] as const;
export const AMOUNT_VALUES = [0.1, 0.25, 0.5, 1] as const;

export const SUMMARY_STATS: {
  icon: LucideIcon;
  label: string;
  value: string;
  valueClass?: string;
}[] = [
  { icon: ShoppingCart, label: "Initial", value: "0" },
  { icon: Tag, label: "Sold", value: "0" },
  { icon: Archive, label: "Holding", value: "0" },
  { icon: ChartLine, label: "PnL", value: "0", valueClass: "text-green-main" },
];

// TurnkeyCard demo wallets
export const TURNKEY_WALLETS = [
  { emoji: "💎", name: "Winner" },
  { emoji: "🎲", name: "Test" },
  { emoji: "🍀", name: "Lucky" },
  { emoji: "🌊", name: "Trendy" },
  { emoji: "🚀", name: "Rocket" },
  { emoji: "🔥", name: "Hot" },
  { emoji: "⚡", name: "Fast" },
  { emoji: "🌌", name: "Galaxy" },
] as const;

export { EASTER_EGGS, CHATS } from "./telegram-demo";
export {
  TITLE_CONFIG,
  CTA_BUTTON_CONFIG,
  CTA_TEXT_VARIANT_CLASSES,
} from "./hero";
export {
  ANIMATED_DECOR_DELAY_IN_MILLISECONDS,
  FIVE_MARKS_DELAY_IN_MILLISECONDS,
  TITLE_AND_CTA_DELAY_IN_MILLISECONDS,
  FADE_IN_INTERSECTION_THRESHOLD,
} from "./animations";

export const ANIMATED_DECOR_FRAMES = [
  "/animated-decor/ad-1.svg",
  "/animated-decor/ad-2.svg",
  "/animated-decor/ad-3.svg",
  "/animated-decor/ad-4.svg",
  "/animated-decor/ad-5.svg",
];

export const FIVE_MARKS_FRAMES = [
  "/five-marks/5m-1.svg",
  "/five-marks/5m-2.svg",
  "/five-marks/5m-3.svg",
  "/five-marks/5m-4.svg",
  "/five-marks/5m-5.svg",
  "/five-marks/5m-6.svg",
  "/five-marks/5m-7.svg",
];
