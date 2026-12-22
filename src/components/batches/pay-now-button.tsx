"use client";

import { useRef, useState } from "react";
import { Button, Spinner, toast } from "@heroui/react";
import { FiCreditCard } from "react-icons/fi";
import { apiFetch } from "@/lib/api";

export default function PayNowButton({ orderId, label = "Pay Now" }: { orderId: string; label?: string }) {
  const [loading, setLoading] = useState(false);
  const starting = useRef(false);

  async function startCheckout() {
    if (starting.current) return;
    starting.current = true;
    setLoading(true);
    try {
      const { url } = await apiFetch<{ url: string }>(`/payments/checkout/${orderId}`, { method: "POST" });
      const checkout = new URL(url);
      if (checkout.origin !== "https://checkout.stripe.com") throw new Error("Invalid Stripe Checkout URL.");
      window.location.assign(checkout.href);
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
