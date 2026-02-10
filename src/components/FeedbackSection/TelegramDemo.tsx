"use client";

import {
  Check,
  EllipsisVertical,
  Menu,
  Phone,
  Search,
  Smile,
  SendHorizontal,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { CHATS } from "@/constants";
import type { Chat, ChatMessage } from "@/types";

export default function TelegramDemo() {
  const [selectedChat, setSelectedChat] = useState<Chat | undefined>(CHATS[1]);
  const [search, setSearch] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [extraMessages, setExtraMessages] = useState<
    Record<string, ChatMessage[]>
  >({});
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredChats = CHATS.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase()),
  );

  const allMessages = selectedChat
    ? [
        ...selectedChat.messages,
        ...(extraMessages[selectedChat.name] ?? []),
      ]
    : [];

  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

  function sendMessage() {
    if (!messageInput.trim() || !selectedChat) return;
    const newMsg: ChatMessage = {
      text: messageInput.trim(),
      time: currentTime,
      isOwn: true,
    };
    setExtraMessages((prev) => ({
      ...prev,
      [selectedChat.name]: [...(prev[selectedChat.name] ?? []), newMsg],
    }));
    setMessageInput("");
  }

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [allMessages.length]);

  return (
    <div className="px-[20px] mt-[50px] lg:mt-[140px] mb-2 font-ibm-plex">
      <div className="max-w-[1152px] mx-auto">
        <div className="rounded-[5px] border border-[hsl(var(--stroke-main))] backdrop-blur-[4px] bg-[linear-gradient(247.74deg,hsl(var(--section-fill-2))_0.02%,hsl(var(--bg-3))_21.79%,hsl(var(--bg-3))_74.47%,hsl(var(--section-fill-2))_99.98%)] flex h-[467px]">
          {/* Chat list */}
          <div className="flex flex-col w-[300px]">
            <div className="flex items-center gap-4 px-4 py-2 border-b border-[hsl(var(--section-fill-1))]">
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
              const chatMessages = [
                ...chat.messages,
                ...(extraMessages[chat.name] ?? []),
              ];
              const last = chatMessages[chatMessages.length - 1];
              return (
                <div
                  key={index}
                  className={`w-[300px] py-[12px] px-[20px] border-b border-[hsl(var(--section-fill-1))] flex gap-[4px] cursor-pointer ${selectedChat?.name === chat.name ? "bg-[hsl(var(--base-2))]" : "bg-[hsl(var(--base-2)_/_0.2)] bg-opacity-20"}`}
                  onClick={() => setSelectedChat(chat)}
                >
                  <Image
                    src={chat.avatar}
                    alt={chat.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <div className="flex flex-col w-full">
                    <div className="flex items-center justify-between text-typo-sec">
                      <span
                        className={`font-[600] ${selectedChat?.name === chat.name ? "text-white" : "text-typo-sec"}`}
                      >
                        {chat.name}
                        {chat.isVerified && (
                          <span className="ml-1 text-indigo-400">✓</span>
                        )}
                      </span>
                      <span className="font-500 text-[12px]">
                        {last?.time}
                      </span>
                    </div>
                    <span className="text-[14px] font-[500] truncate text-typo-sec">
                      {last ? `${last.isOwn ? "You: " : ""}${last.text}` : ""}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Message view */}
          <div className="flex flex-1 flex-col border-l border-[hsl(var(--section-fill-1))]">
            {selectedChat && (
              <>
                {/* Chat header */}
                <div className="flex shrink-0 items-center gap-2 border-b border-stroke-main bg-bg-2 px-4 py-2">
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
                      last seen 5 mins ago
                    </span>
                  </div>
                  <Search className="h-5 w-5 text-typo-sec" />
                  <Phone className="h-5 w-5 text-typo-sec" />
                  <EllipsisVertical className="h-5 w-5 text-typo-sec" />
                </div>

                {/* Messages */}
                <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto px-5 py-6 scrollbar-none">
                  {/* Date badge */}
                  <div className="self-center rounded-[12px] bg-btn-300 px-3 py-1">
                    <span className="text-[16px] leading-[20px] text-bg-2">
                      Today
                    </span>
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
                        <p className="text-[16px] leading-[20px] text-white">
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
                      {["😀", "😂", "😍", "🤔", "👍", "🔥", "🚀", "💎", "😎", "🙌", "❤️", "😲", "🎉", "💪", "⚡", "😄"].map(
                        (emoji) => (
                          <button
                            key={emoji}
                            className="h-8 w-8 cursor-pointer rounded text-xl hover:bg-base-2"
                            onClick={() => {
                              setMessageInput((prev) => prev + emoji);
                              setShowEmojiPicker(false);
                              inputRef.current?.focus();
                            }}
                          >
                            {emoji}
                          </button>
                        ),
                      )}
                    </div>
                  )}
                  <div className="flex h-[56px] items-center gap-4 rounded-[12px] bg-section-fill-1 px-4 py-2">
                    <button
                      onClick={() => setShowEmojiPicker((prev) => !prev)}
                      className="cursor-pointer"
                    >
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
