import { Menu, Search } from "lucide-react";
import Image from "next/image";

import type { Chat, ChatMessage } from "@/types";

import VerifiedBadge from "./VerifiedBadge";

interface ChatsSelectorProps {
  search: string;
  setSearch: (value: string) => void;
  filteredChats: Chat[];
  selectedChat: Chat | undefined;
  selectChat: (chat: Chat) => void;
  getUnseenCount: (chat: Chat) => number;
  getChatPreview: (chat: Chat) => ChatMessage | undefined;
}

export default function ChatsSelector({
  search,
  setSearch,
  filteredChats,
  selectedChat,
  selectChat,
  getUnseenCount,
  getChatPreview,
}: ChatsSelectorProps) {
  return (
    <div className="flex flex-1 overflow-hidden flex-col">
      <div className="flex items-center gap-4 px-4 py-2">
        <Menu className="h-6 w-6 shrink-0 text-typo-sec" />
        <div className="flex flex-1 items-center gap-1.5 rounded-[22px] bg-base-2 px-4 py-1.5">
          <Search className="h-[18px] w-[18px] shrink-0 text-typo-sec" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full bg-transparent text-[14px] text-white placeholder:text-typo-sec outline-none"
          />
        </div>
      </div>
      {filteredChats.map((chat, index) => {
        const last = getChatPreview(chat);
        const unseenCount = getUnseenCount(chat);
        return (
          <div
            key={index}
            className={`py-[12px] px-[20px] flex gap-[4px] cursor-pointer ${selectedChat?.name === chat.name ? "bg-[hsl(var(--base-2))]" : "bg-bg-2"}`}
            onClick={() => selectChat(chat)}
          >
            <Image
              src={chat.avatar}
              alt={chat.name}
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="flex flex-col min-w-0 flex-1">
              <div className="flex items-center justify-between text-typo-sec">
                <span
                  className={`font-[600] ${selectedChat?.name === chat.name ? "text-white" : "text-typo-sec"}`}
                >
                  {chat.name}
                  {chat.isVerified && <VerifiedBadge />}
                </span>
                <span className="font-500 text-[12px]">{last?.time}</span>
              </div>
              <div className="flex items-center gap-1 justify-between">
                <span className="text-[14px] font-[500] truncate text-typo-sec">
                  {last ? `${last.isOwn ? "You: " : ""}${last.text}` : ""}
                </span>
                {unseenCount > 0 && (
                  <span className="flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[11px] font-bold text-white">
                    {unseenCount}
                  </span>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
