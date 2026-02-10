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

import { useTelegramDemo } from "@/hooks";

export default function TelegramDemo() {
  const {
    selectedChat,
    selectChat,
    getUnseenCount,
    search,
    setSearch,
    messageInput,
    setMessageInput,
    showEmojiPicker,
    messagesEndRef,
    inputRef,
    filteredChats,
    allMessages,
    sendMessage,
    addEmoji,
    toggleEmojiPicker,
    getChatPreview,
  } = useTelegramDemo();

  return (
    <div className="px-[20px] mt-[50px] lg:mt-[140px] flex justify-center items-center mb-2 font-ibm-plex">
      <div className="max-w-full lg:max-w-[1000px]">
        <div className="rounded-[5px] border border-stroke-main bg-bg-2 flex h-[600px]">
          {/* Chat list */}
          <div className="flex flex-[1_1_33.333%] min-w-0 flex-col">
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
                        {chat.isVerified && (
                          <span className="ml-1 text-indigo-400">✓</span>
                        )}
                      </span>
                      <span className="font-500 text-[12px]">{last?.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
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

          {/* Message view */}
          <div className="flex flex-[2_1_66.666%] min-w-0 flex-col border-l border-[hsl(var(--section-fill-1))]">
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
                    <button
                      onClick={toggleEmojiPicker}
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
