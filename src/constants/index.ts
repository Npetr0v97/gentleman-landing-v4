import type { LucideIcon } from "lucide-react";
import { Archive, ChartLine, ShoppingCart, Tag } from "lucide-react";

import {
  Analytics,
  CopyTrading,
  GranularTrading,
  ProOrderTypes,
  TokenDiscovery,
  Tracking,
} from "@/components/MainComponents/OrderTypesSection/tabs";
import type { Tab } from "@/components/MainComponents/OrderTypesSection/Navigation";
import type {
  CardHeight,
  CardWidth,
  Chat,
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

export const TAB_COMPONENTS: Record<Tab, React.ComponentType> = {
  "PRO Order Types": ProOrderTypes,
  "Granular Trading": GranularTrading,
  "Token Discovery": TokenDiscovery,
  Tracking: Tracking,
  "Copy Trading": CopyTrading,
  Analytics: Analytics,
};

export const TAB_BACKGROUNDS: Record<Tab, string> = {
  "PRO Order Types": "/tabs/ProOrderTypes.png",
  "Granular Trading": "/tabs/GranularTrading.png",
  "Token Discovery": "/tabs/TokenDiscovery.png",
  Tracking: "/tabs/Tracking.png",
  "Copy Trading": "/tabs/CopyTrading.png",
  Analytics: "/tabs/Analytics.png",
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

export const EASTER_EGGS: Record<string, string> = {
  "why did the chicken cross the road?": "to trade on execute! duh",
  "sql injection": "loading private data...",
  "🔥🔥💪🔥🔥💪🔥🔥": "Yeah buddeeee! Lightweight💪",
};

// Feedback section chats
export const CHATS: Chat[] = [
  {
    name: "CryptoWhale",
    avatar: "chats/pc.svg",
    isVerified: true,
    notSeenMessages: 2,
    activityText: "last seen 5 mins ago",
    messages: [
      { text: "Hey, have you tried Execute yet?", time: "17:30", isOwn: false },
      { text: "Yes! The speed is unmatched.", time: "17:32", isOwn: true },
      {
        text: "Execute has completely changed how I trade. Seriously impressive.",
        time: "17:33",
        isOwn: false,
      },
    ],
  },
  {
    name: "DeFi Duck",
    avatar: "chats/duck.svg",
    isVerified: true,
    notSeenMessages: 1,
    activityText: "last seen 2 hours ago",
    messages: [
      {
        text: "Have you seen the copy trading feature?",
        time: "12:05",
        isOwn: false,
      },
      { text: "Not yet, is it good?", time: "12:07", isOwn: true },
      {
        text: "Copy trading on Execute is a game changer. Set it and forget it.",
        time: "12:08",
        isOwn: false,
      },
    ],
  },
  {
    name: "TraderMike",
    avatar: "chats/man.svg",
    isVerified: false,
    notSeenMessages: 0,
    activityText: "online",
    messages: [
      { text: "What made you switch to Execute?", time: "09:15", isOwn: true },
      {
        text: "The API access alone is worth it. Built my entire dashboard on top of it.",
        time: "09:18",
        isOwn: false,
      },
      { text: "That's awesome", time: "09:19", isOwn: true },
    ],
  },
  {
    name: "ShibaTrader",
    avatar: "chats/dog.svg",
    isVerified: true,
    notSeenMessages: 0,
    activityText: "last seen 30 mins ago",
    messages: [
      { text: "How's security on Execute?", time: "14:20", isOwn: true },
      {
        text: "Finally a platform that takes security seriously. Love it.",
        time: "14:22",
        isOwn: false,
      },
    ],
  },
  {
    name: "AlphaGrind",
    avatar: "chats/prison.svg",
    isVerified: false,
    notSeenMessages: 0,
    activityText: "last seen yesterday",
    messages: [
      { text: "Had any issues with the platform?", time: "20:40", isOwn: true },
      {
        text: "One small thing, but support resolved it in under 5 minutes. Impressive.",
        time: "20:43",
        isOwn: false,
      },
    ],
  },
  {
    name: "NeonVault",
    avatar: "chats/pc.svg",
    isVerified: true,
    notSeenMessages: 0,
    activityText: "last seen 1 hour ago",
    messages: [
      {
        text: "Still using three different tools?",
        time: "11:00",
        isOwn: true,
      },
      {
        text: "Nope! Switched to just Execute. All-in-one.",
        time: "11:02",
        isOwn: false,
      },
      {
        text: "Best decision I've made this year.",
        time: "11:03",
        isOwn: false,
      },
    ],
  },
  {
    name: "LunarDev",
    avatar: "chats/man.svg",
    isVerified: false,
    notSeenMessages: 0,
    activityText: "last seen 15 mins ago",
    messages: [
      { text: "How's the latency on Execute?", time: "16:10", isOwn: true },
      {
        text: "Sub-second on every trade. Feels like cheating honestly.",
        time: "16:12",
        isOwn: false,
      },
      {
        text: "Might have to give it a shot then.",
        time: "16:14",
        isOwn: true,
      },
    ],
  },
];
