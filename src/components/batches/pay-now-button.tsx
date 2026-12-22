"use client";

import { useRef, useState } from "react";
import { Button, Spinner, toast } from "@heroui/react";
import { FiCreditCard } from "react-icons/fi";
import { openCheckout } from "@/lib/api";
import { usePublicLanguage } from "@/components/public-language";

export default function PayNowButton({ orderId, label = "Pay Now", localized = false }: { orderId: string; label?: string; localized?: boolean }) {
  const { t } = usePublicLanguage();
  const [loading, setLoading] = useState(false);
  const starting = useRef(false);

  async function startCheckout() {
    if (starting.current) return;
    starting.current = true;
    setLoading(true);
    try {
      await openCheckout(orderId);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Could not open Stripe Checkout.";
      toast.danger(localized ? t(message) : message);
      starting.current = false;
      setLoading(false);
    }
  }

  const text = loading ? "Opening Stripe..." : label;
  return (
    <Button type="button" onPress={startCheckout} isDisabled={loading} aria-busy={loading} className="bg-green-700 text-white">
      {loading ? <Spinner size="sm" color="current" aria-hidden /> : <FiCreditCard aria-hidden />}
      {localized ? t(text) : text}
    </Button>
  );
}
