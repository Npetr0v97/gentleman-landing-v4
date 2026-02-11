"use client";

import { useTelegramDemo } from "@/hooks";

import ChatsSelector from "./ChatsSelector";
import ChatContent from "./ChatContent";

export default function TelegramDemo() {
  const {
    selectedChat,
    selectChat,
    deselectChat,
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
    <div className="px-[20px] flex justify-center mb-2 font-ibm-plex">
      <div className="w-full lg:w-[1000px]">
        <div className="rounded-[5px] border border-stroke-main bg-bg-2 flex h-[600px]">
          {/* Chat list - hidden on small when a chat is selected */}
          <div
            className={`${selectedChat ? "hidden md:flex" : "flex"} w-full md:w-1/3 overflow-hidden flex-col`}
          >
            <ChatsSelector
              search={search}
              setSearch={setSearch}
              filteredChats={filteredChats}
              selectedChat={selectedChat}
              selectChat={selectChat}
              getUnseenCount={getUnseenCount}
              getChatPreview={getChatPreview}
            />
          </div>
          {/* Chat content - full width on small, 2/3 on large */}
          <div
            className={`${selectedChat ? "flex" : "hidden md:flex"} w-full md:w-2/3 overflow-hidden flex-col border-l border-[hsl(var(--section-fill-1))]`}
          >
            {selectedChat && (
              <ChatContent
                selectedChat={selectedChat}
                allMessages={allMessages}
                messageInput={messageInput}
                setMessageInput={setMessageInput}
                showEmojiPicker={showEmojiPicker}
                messagesEndRef={messagesEndRef}
                inputRef={inputRef}
                sendMessage={sendMessage}
                addEmoji={addEmoji}
                toggleEmojiPicker={toggleEmojiPicker}
                onBack={deselectChat}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
