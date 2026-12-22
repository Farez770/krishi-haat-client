"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Alert, Chip, Spinner } from "@heroui/react";
import { FiShoppingBag } from "react-icons/fi";
import { apiFetch } from "@/lib/api";

type Order = {
  _id: string;
  batchTitle: string;
  quantityKg: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
};

const money = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });

export default function MyOrders() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    apiFetch<Order[]>("/orders/my-orders", { signal: controller.signal, cache: "no-store" })
      .then((data) => { if (!controller.signal.aborted) setOrders(data); })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Could not load orders.");
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="space-y-4">
      <h1 className="flex items-center gap-2 text-2xl font-bold text-green-950"><FiShoppingBag aria-hidden /> My Orders</h1>
      {error ? (
        <Alert status="danger"><Alert.Indicator /><Alert.Content><Alert.Title>{error}</Alert.Title></Alert.Content></Alert>
      ) : !orders ? (
        <p role="status" className="flex items-center gap-2"><Spinner size="sm" /> Loading orders...</p>
      ) : orders.length === 0 ? (
        <p>You have no pre-orders yet.</p>
      ) : (
        <ul className="grid gap-3 lg:grid-cols-2">
          {orders.map((order) => (
            <li key={order._id} className="space-y-2 rounded-xl border border-green-100 bg-white p-4">
              <h2 className="break-words font-semibold text-green-950">{order.batchTitle}</h2>
              <p className="text-sm text-gray-700">{order.quantityKg} kg · {money.format(order.totalAmount)}</p>
              <div className="flex flex-wrap gap-2">
                <Chip variant="soft" className="capitalize">{order.status}</Chip>
                <Chip variant="soft" className="capitalize">{order.paymentStatus.replaceAll("_", " ")}</Chip>
              </div>
              <Link href={{ pathname: "/payment/success", query: { orderId: order._id } }} className="text-sm font-semibold text-green-800 underline">
                View payment status
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
