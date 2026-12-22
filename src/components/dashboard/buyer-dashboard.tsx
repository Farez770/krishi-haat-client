"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Alert, Chip, Spinner, Table } from "@heroui/react";
import { FiActivity, FiDollarSign, FiPackage, FiShoppingBag } from "react-icons/fi";
import { apiFetch } from "@/lib/api";

export const money = new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT" });
export const date = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "Asia/Dhaka" });

export function BuyerData<T>({ path, empty, children }: {
  path: string;
  empty?: string;
  children: (data: T) => ReactNode;
}) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    apiFetch<T>(path, { signal: controller.signal, cache: "no-store" })
      .then((result) => { if (!controller.signal.aborted) setData(result); })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setError(error instanceof Error ? error.message : "Could not load dashboard data.");
      });
    return () => controller.abort();
  }, [path]);

  if (error) return <Alert status="danger"><Alert.Indicator /><Alert.Content><Alert.Title>{error}</Alert.Title></Alert.Content></Alert>;
  if (data === null) return <p role="status" className="flex items-center gap-2"><Spinner size="sm" /> Loading...</p>;
  if (Array.isArray(data) && !data.length) return <p className="rounded-xl border border-green-100 bg-white p-4">{empty}</p>;
  return children(data);
}

type Stats = { totalOrders: number; activeOrders: number; totalKgPurchased: number; totalSpent: number };
const stats = [
  { key: "totalOrders", label: "Total Orders", Icon: FiShoppingBag },
  { key: "activeOrders", label: "Active Orders", Icon: FiActivity },
  { key: "totalKgPurchased", label: "Total Kg Purchased", Icon: FiPackage },
  { key: "totalSpent", label: "Total Spent (BDT)", Icon: FiDollarSign },
] as const;

export function BuyerStats() {
  return (
    <BuyerData<Stats> path="/orders/stats">
      {(data) => (
        <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map(({ key, label, Icon }) => (
            <div key={key} className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
              <Icon className="size-5 text-green-700" aria-hidden />
              <dt className="mt-3 text-sm font-semibold text-gray-700">{label}</dt>
              <dd className="mt-1 text-2xl font-bold text-green-950">
                {key === "totalSpent" ? money.format(data[key]) : data[key].toLocaleString("en-BD")}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </BuyerData>
  );
}

type Payment = {
  _id: string;
  batchTitle: string;
  cropName: string;
  amount: number;
  tranId: string;
  cardType?: string;
  status: "VALID" | "FAILED" | "CANCELLED";
  refundStatus?: string;
  createdAt: string;
};

export function PaymentHistory() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-green-950">Payment History</h1>
      <BuyerData<Payment[]> path="/payments/my" empty="You have no completed payment attempts yet.">
        {(payments) => (
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="Payment history" className="min-w-[740px]">
                <Table.Header>
                  {["Batch / Crop", "Amount", "Transaction ID", "Method", "Status", "Date"].map((label, index) => (
                    <Table.Column key={label} isRowHeader={index === 0}>{label}</Table.Column>
                  ))}
                </Table.Header>
                <Table.Body>
                  {payments.map((payment) => (
                    <Table.Row key={payment._id} id={payment._id}>
                      <Table.Cell><strong>{payment.batchTitle}</strong><p>{payment.cropName}</p></Table.Cell>
                      <Table.Cell className="whitespace-nowrap">{money.format(payment.amount)}</Table.Cell>
                      <Table.Cell>{payment.tranId}</Table.Cell>
                      <Table.Cell className="capitalize">{payment.cardType ?? "Stripe Checkout"}</Table.Cell>
                      <Table.Cell>
                        <Chip color={payment.status === "VALID" ? "success" : payment.status === "FAILED" ? "danger" : "warning"} variant="soft">{payment.status}</Chip>
                        {payment.refundStatus && <p className="mt-1 text-xs text-gray-600">Refund {payment.refundStatus.replaceAll("_", " ")}</p>}
                      </Table.Cell>
                      <Table.Cell className="whitespace-nowrap">{date.format(new Date(payment.createdAt))}</Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        )}
      </BuyerData>
    </section>
  );
}
