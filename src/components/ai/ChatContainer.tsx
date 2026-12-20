"use client";

import { useState } from "react";
import { Alert, Spinner } from "@heroui/react";
import { FaSeedling } from "react-icons/fa6";
import { FiUser } from "react-icons/fi";
import ChatInput from "@/components/ai/ChatInput";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export default function ChatContainer() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSend = (content: string) => {
    const trimmedContent = content.trim();
    if (!trimmedContent) return;

    setIsLoading(false);
    setError(null);

    const newMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedContent,
    };

    setMessages((previousMessages) => [...previousMessages, newMessage]);
  };

  return (
    <div className="relative flex min-h-[26rem] flex-col gap-5 bg-gradient-to-b from-green-50/70 via-white to-white p-5 sm:min-h-[30rem] sm:p-7 md:min-h-[34rem]">
      {/* Conversation area */}
      <div className="max-h-[20rem] flex-1 space-y-4 overflow-y-auto pr-1 sm:max-h-[24rem] md:max-h-[28rem]">
        {/* Welcome message */}
        <div className="flex items-start gap-3 sm:gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-green-700 text-white shadow-sm">
            <FaSeedling className="size-5" aria-hidden />
          </span>
          <div className="max-w-2xl rounded-2xl rounded-tl-md border border-green-100 bg-white/90 px-4 py-3 text-sm leading-7 text-gray-700 shadow-sm backdrop-blur md:text-base">
            Hello! I&apos;m your KrishiHaat AI Assistant. I can help you learn
            about seasonal crops, discover harvests, and understand the
            pre-order process.
          </div>
        </div>

        {/* Messages */}
        {messages.map((message) =>
          message.role === "user" ? (
            <div
              key={message.id}
              className="flex items-start justify-end gap-3 sm:gap-4"
            >
              <div className="max-w-2xl rounded-2xl rounded-tr-md bg-green-700 px-4 py-3 text-sm leading-7 text-white shadow-sm md:text-base">
                {message.content}
              </div>
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-green-100 text-green-800 ring-1 ring-green-200">
                <FiUser className="size-5" aria-hidden />
              </span>
            </div>
          ) : (
            <div
              key={message.id}
              className="flex items-start gap-3 sm:gap-4"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-green-700 text-white shadow-sm">
                <FaSeedling className="size-5" aria-hidden />
              </span>
              <div className="max-w-2xl rounded-2xl rounded-tl-md border border-green-100 bg-white/90 px-4 py-3 text-sm leading-7 text-gray-700 shadow-sm backdrop-blur md:text-base">
                {message.content}
              </div>
            </div>
          )
        )}

        {/* Loading state (for future Gemini API integration) */}
        {isLoading && (
          <div className="flex items-start gap-3 sm:gap-4" role="status" aria-live="polite">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-green-700 text-white shadow-sm">
              <FaSeedling className="size-5" aria-hidden />
            </span>
            <div className="flex items-center gap-2 rounded-2xl rounded-tl-md border border-green-100 bg-white/90 px-4 py-3 text-sm text-gray-600 shadow-sm backdrop-blur">
              <Spinner size="sm" color="current" className="text-green-700" aria-hidden />
              KrishiHaat Assistant is thinking...
            </div>
          </div>
        )}
      </div>

      {/* Error state (for future Gemini API integration) */}
      {error && (
        <Alert status="danger" className="rounded-2xl">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Assistant unavailable</Alert.Title>
            <Alert.Description>{error}</Alert.Description>
          </Alert.Content>
        </Alert>
      )}

      {/* Message input */}
      <div className="mt-auto border-t border-green-100/80 pt-4">
        <ChatInput onSend={handleSend} isLoading={isLoading} />
      </div>
    </div>
  );
}
