import { useRef, useState } from "react";

import { CHATS } from "@/constants";
import type { Chat, ChatMessage } from "@/types";

const EASTER_EGGS: Record<string, string> = {
  "winner WINNER chicken dinner!": "https://solscan.io/block/399013860",
  "postin me stendup": "Ma4kai ve.🎉",
  "🔥🔥💪🔥🔥💪🔥🔥": "Yeah buddeeee! Lightweight💪",
};

export default function useTelegramDemo() {
  const [selectedChat, setSelectedChat] = useState<Chat | undefined>(CHATS[2]);
  const [search, setSearch] = useState("");
  const [messageInput, setMessageInput] = useState("");
  const [extraMessages, setExtraMessages] = useState<
    Record<string, ChatMessage[]>
  >({});
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [seenChats, setSeenChats] = useState<Set<string>>(
    new Set([CHATS[2].name]),
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function selectChat(chat: Chat) {
    setSelectedChat(chat);
    setSeenChats((prev) => new Set([...prev, chat.name]));
  }

  function deselectChat() {
    setSelectedChat(undefined);
  }

  function getUnseenCount(chat: Chat): number {
    if (seenChats.has(chat.name)) return 0;
    return chat.notSeenMessages;
  }

  const filteredChats = CHATS.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase()),
  );

  const allMessages = selectedChat
    ? [...selectedChat.messages, ...(extraMessages[selectedChat.name] ?? [])]
    : [];

  const now = new Date();
  const currentTime = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

  function sendMessage() {
    if (!messageInput.trim() || !selectedChat) return;
    const trimmed = messageInput.trim();
    const newMsg: ChatMessage = {
      text: trimmed,
      time: currentTime,
      isOwn: true,
    };
    const chatName = selectedChat.name;
    setExtraMessages((prev) => ({
      ...prev,
      [chatName]: [...(prev[chatName] ?? []), newMsg],
    }));
    setMessageInput("");

    const reply = EASTER_EGGS[trimmed];
    if (reply) {
      setTimeout(() => {
        const replyMsg: ChatMessage = {
          text: reply,
          time: currentTime,
          isOwn: false,
        };
        setExtraMessages((prev) => ({
          ...prev,
          [chatName]: [...(prev[chatName] ?? []), replyMsg],
        }));
      }, 800);
    }
  }

  function addEmoji(emoji: string) {
    setMessageInput((prev) => prev + emoji);
    setShowEmojiPicker(false);
    inputRef.current?.focus();
  }

  function toggleEmojiPicker() {
    setShowEmojiPicker((prev) => !prev);
  }

  function getChatPreview(chat: Chat) {
    const chatMessages = [
      ...chat.messages,
      ...(extraMessages[chat.name] ?? []),
    ];
    return chatMessages[chatMessages.length - 1];
  }

  return {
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
  };
}
