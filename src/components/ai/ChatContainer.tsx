"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Alert, Button, Spinner } from "@heroui/react";
import { FaSeedling } from "react-icons/fa6";
import { FiUser } from "react-icons/fi";
import ChatInput from "@/components/ai/ChatInput";
import { apiFetch } from "@/lib/api";
import { useJwtUser } from "@/lib/use-jwt-user";

type BatchMatch = {
  _id: string;
  title: string;
  district: string;
  pricePerKg: number;
  availableKg: number;
  minOrderKg: number;
  deliveryCharge: number;
};

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  batches?: BatchMatch[];
};

export default function ChatContainer() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState<ChatMessage | null>(null);
  const sending = useRef(false);
  const end = useRef<HTMLDivElement>(null);
  const { user } = useJwtUser();

  useEffect(() => {
    if (messages.length || pending) end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, pending, isLoading]);

  const handleSend = async (content: string) => {
    const trimmedContent = content.trim();
    if (!trimmedContent || sending.current || !user || (user.role ?? "user") !== "user") return;

    sending.current = true;
    setIsLoading(true);
    setError(null);

    const newMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedContent,
    };

    setPending(newMessage);
    try {
      const { reply, batches } = await apiFetch<{ reply: string; batches: BatchMatch[] }>("/ai/chat", {
        method: "POST",
        body: JSON.stringify({
          messages: [...messages.slice(-8), newMessage].map(({ role, content }) => ({ role, content })),
        }),
      });
      setMessages((previous) => [
        ...previous,
        newMessage,
        { id: crypto.randomUUID(), role: "assistant", content: reply, batches },
      ]);
      setPending(null);
    } catch (error) {
      setError(error instanceof Error && error.message ? error.message : "Could not reach the assistant. Please try again.");
    } finally {
      setIsLoading(false);
      sending.current = false;
    }
  };

  return (
    <div className="relative flex min-h-[26rem] flex-col gap-5 bg-gradient-to-b from-green-50/70 via-white to-white p-5 sm:min-h-[30rem] sm:p-7 md:min-h-[34rem]">
      {/* Conversation area */}
      <div className="max-h-[20rem] flex-1 space-y-4 overflow-y-auto pr-1 sm:max-h-[24rem] md:max-h-[28rem]" role="log" aria-label="Conversation">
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
        {(pending ? [...messages, pending] : messages).map((message) =>
          message.role === "user" ? (
            <div
              key={message.id}
              className="flex items-start justify-end gap-3 sm:gap-4"
            >
              <div className="max-w-2xl rounded-2xl rounded-tr-md bg-green-700 px-4 py-3 text-sm leading-7 text-white shadow-sm md:text-base">
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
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
              <div className="min-w-0 max-w-2xl rounded-2xl rounded-tl-md border border-green-100 bg-white/90 px-4 py-3 text-sm leading-7 text-gray-700 shadow-sm backdrop-blur md:text-base">
                <p className="whitespace-pre-wrap break-words">{message.content}</p>
                {!!message.batches?.length && (
                  <ul className="mt-3 space-y-2">
                    {message.batches.map((batch) => (
                      <li key={batch._id} className="rounded-xl border border-green-100 bg-green-50 p-3 text-sm">
                        <Link href={`/batches/${batch._id}`} className="font-semibold text-green-900 underline">{batch.title}</Link>
                        <p>{batch.district} · BDT {batch.pricePerKg}/kg · {batch.availableKg} kg available</p>
                        <p>Minimum {batch.minOrderKg} kg · Delivery BDT {batch.deliveryCharge}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )
        )}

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
        <div ref={end} />
      </div>

      {error && (
        <Alert status="danger" className="rounded-2xl">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Title>Assistant unavailable</Alert.Title>
            <Alert.Description>{error}</Alert.Description>
            {pending && <Button type="button" variant="outline" size="sm" onPress={() => void handleSend(pending.content)}>Try again</Button>}
          </Alert.Content>
        </Alert>
      )}

      {/* Message input */}
      <div className="mt-auto border-t border-green-100/80 pt-4">
        {!user ? (
          <Link href={{ pathname: "/login", query: { redirect: "/ai-assistant" } }} className="font-semibold text-green-800 underline">
            Log in as a buyer to chat
          </Link>
        ) : (user.role ?? "user") !== "user" ? (
          <p className="text-sm text-gray-600">This assistant is available to buyer accounts.</p>
        ) : (
          <ChatInput onSend={handleSend} isLoading={isLoading} />
        )}
      </div>
    </div>
  );
}
