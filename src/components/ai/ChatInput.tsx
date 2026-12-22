"use client";

import { T, usePublicLanguage } from "@/components/public-language";
import { useState } from "react";
import { Button, Input } from "@heroui/react";
import { FiHelpCircle, FiSend } from "react-icons/fi";

const suggestedQuestions = [
  "Which crops are in season?",
  "How do I pre-order a harvest?",
  "How does KrishiHaat work?",
  "How can I become an operator?",
];

type ChatInputProps = {
  onSend: (message: string) => void;
  isLoading: boolean;
};

export default function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const { t } = usePublicLanguage();
  const [message, setMessage] = useState("");

  const canSend = message.trim().length > 0;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoading) return;

    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    onSend(trimmedMessage);
    setMessage("");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-green-700">
          <FiHelpCircle className="size-4" aria-hidden />
          <T>{"Suggested questions"}</T>
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestedQuestions.map((question) => (
          <Button
            key={question}
            type="button"
            variant="outline"
            size="sm"
            isDisabled={isLoading}
            onClick={() => setMessage(t(question))}
            className="h-auto max-w-full whitespace-normal rounded-full border-green-200 bg-white px-3 py-2 text-left text-sm font-medium text-green-800 transition hover:border-green-300 hover:bg-green-50 sm:text-sm"
          >
            {t(question)}
          </Button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <Input
          fullWidth
          maxLength={800}
          disabled={isLoading}
          aria-label={t("Message")}
          placeholder={t("Ask about crops, harvests or pre-orders...")}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="h-11 rounded-xl border-input bg-white text-sm text-gray-800 placeholder:text-gray-600 focus:border-ring focus:ring-2 focus:ring-ring"
        />
        <Button
          type="submit"
          isDisabled={!canSend || isLoading}
          isIconOnly
          aria-label={t("Send message")}
          variant="primary"
          className="size-11 shrink-0 rounded-xl"
        >
          <FiSend className="size-4" aria-hidden />
        </Button>
      </form>
    </div>
  );
}
