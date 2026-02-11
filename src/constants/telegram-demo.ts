import type { Chat } from "@/types";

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
