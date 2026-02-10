"use client";

import { useTelegramDemo } from "@/hooks";

import ChatsSelector from "./ChatsSelector";
import ChatContent from "./ChatContent";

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
    <div className="px-[20px] flex justify-center items-center mb-2 font-ibm-plex">
      <div className="max-w-full lg:max-w-[1000px]">
        <div className="rounded-[5px] border border-stroke-main bg-bg-2 flex h-[600px]">
          <ChatsSelector
            search={search}
            setSearch={setSearch}
            filteredChats={filteredChats}
            selectedChat={selectedChat}
            selectChat={selectChat}
            getUnseenCount={getUnseenCount}
            getChatPreview={getChatPreview}
          />
          <div className="flex flex-[2_1_66.666%] min-w-0 flex-col border-l border-[hsl(var(--section-fill-1))]">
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
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
