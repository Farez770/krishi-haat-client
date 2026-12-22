"use client";

import { useRef, useState } from "react";
import { Button, Spinner, toast } from "@heroui/react";
import { FiCreditCard } from "react-icons/fi";
import { openCheckout } from "@/lib/api";

export default function PayNowButton({ orderId, label = "Pay Now" }: { orderId: string; label?: string }) {
  const [loading, setLoading] = useState(false);
  const starting = useRef(false);

  async function startCheckout() {
    if (starting.current) return;
    starting.current = true;
    setLoading(true);
    try {
      await openCheckout(orderId);
    } catch (error) {
      toast.danger(error instanceof Error ? error.message : "Could not open Stripe Checkout.");
      starting.current = false;
      setLoading(false);
    }
  }

  return (
    <Button type="button" onPress={startCheckout} isDisabled={loading} aria-busy={loading} className="bg-green-700 text-white">
      {loading ? <Spinner size="sm" color="current" aria-hidden /> : <FiCreditCard aria-hidden />}
      {loading ? "Opening Stripe..." : label}
    </Button>
  );
}
