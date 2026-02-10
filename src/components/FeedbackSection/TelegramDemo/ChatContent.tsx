"use client";

import {
  Check,
  ChevronLeft,
  EllipsisVertical,
  Phone,
  Search,
  Smile,
  SendHorizontal,
} from "lucide-react";
import Image from "next/image";
import type { RefObject } from "react";

import type { Chat, ChatMessage } from "@/types";

interface ChatContentProps {
  selectedChat: Chat;
  allMessages: ChatMessage[];
  messageInput: string;
  setMessageInput: (value: string) => void;
  showEmojiPicker: boolean;
  messagesEndRef: RefObject<HTMLDivElement | null>;
  inputRef: RefObject<HTMLInputElement | null>;
  sendMessage: () => void;
  addEmoji: (emoji: string) => void;
  toggleEmojiPicker: () => void;
  onBack: () => void;
}

export default function ChatContent({
  selectedChat,
  allMessages,
  messageInput,
  setMessageInput,
  showEmojiPicker,
  messagesEndRef,
  inputRef,
  sendMessage,
  addEmoji,
  toggleEmojiPicker,
  onBack,
}: ChatContentProps) {
  return (
    <>
      {/* Chat header */}
      <div className="flex shrink-0 items-center gap-2 border-b border-stroke-main bg-bg-2 px-4 py-2">
        <button onClick={onBack} className="lg:hidden cursor-pointer">
          <ChevronLeft className="h-5 w-5 text-typo-sec" />
        </button>
        <Image
          src={selectedChat.avatar}
          alt={selectedChat.name}
          width={40}
          height={40}
          className="rounded-full"
        />
        <div className="flex flex-1 flex-col gap-1">
          <span className="text-[16px] font-semibold leading-[20px] text-white">
            {selectedChat.name}
          </span>
          <span className="text-[14px] leading-[18px] text-typo-sec">
            {selectedChat.activityText}
          </span>
        </div>
        <div className="flex flex-row gap-4 mr-1 justify-center items-center">
          <Search className="hidden lg:block h-5 w-5 text-typo-sec" />
          <Phone className="h-5 w-5 text-typo-sec" />
          <EllipsisVertical className="h-5 w-5 text-typo-sec" />
        </div>
      </div>

      {/* Messages */}
      <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-6 scrollbar-none">
        {/* Date badge */}
        <div className="self-center rounded-[12px] bg-btn-300 px-3 py-1">
          <span className="text-[16px] leading-[20px] text-bg-2">Today</span>
        </div>

        {allMessages.map((msg, i) => (
          <div
            key={i}
            className={`flex w-full ${msg.isOwn ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`flex max-w-[80%] flex-col gap-1 rounded-[12px] px-3 py-1 ${
                msg.isOwn ? "bg-indigo-600" : "bg-bg-2"
              }`}
            >
              <p className="text-[16px] leading-[20px] text-white break-words">
                {msg.text}
              </p>
              <div className="flex items-center gap-1 self-end">
                <span
                  className={`text-[12px] leading-[16px] ${msg.isOwn ? "text-bg-2" : "text-white"}`}
                >
                  {msg.time}
                </span>
                <Check
                  className={`h-3.5 w-3.5 ${msg.isOwn ? "text-bg-2" : "text-white"}`}
                />
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input bar */}
      <div className="relative mx-4 mb-4 shrink-0">
        {showEmojiPicker && (
          <div className="absolute bottom-full mb-2 left-0 grid grid-cols-8 gap-1 rounded-[12px] bg-section-fill-1 border border-stroke-main p-3">
            {[
              "😀",
              "😂",
              "😍",
              "🤔",
              "👍",
              "🔥",
              "🚀",
              "💎",
              "😎",
              "🙌",
              "❤️",
              "😲",
              "🎉",
              "💪",
              "⚡",
              "😄",
            ].map((emoji) => (
              <button
                key={emoji}
                className="h-8 w-8 cursor-pointer rounded text-xl hover:bg-base-2"
                onClick={() => addEmoji(emoji)}
              >
                {emoji}
              </button>
            ))}
          </div>
        )}
        <div className="flex h-[56px] items-center gap-4 rounded-[12px] bg-section-fill-1 px-4 py-2">
          <button onClick={toggleEmojiPicker} className="cursor-pointer">
            <Smile className="h-6 w-6 shrink-0 text-typo-sec" />
          </button>
          <input
            ref={inputRef}
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
            placeholder="Message"
            className="flex-1 bg-transparent text-[16px] leading-[20px] text-white placeholder:text-typo-sec outline-none"
          />
          <button onClick={sendMessage} className="cursor-pointer">
            <SendHorizontal className="h-6 w-6 shrink-0 text-indigo-600" />
          </button>
        </div>
      </div>
    </>
  );
}
