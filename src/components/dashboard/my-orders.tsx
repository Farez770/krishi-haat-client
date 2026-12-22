"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Chip, Spinner, Table, toast } from "@heroui/react";
import { FiDownload, FiShoppingBag } from "react-icons/fi";
import PayNowButton from "@/components/batches/pay-now-button";
import { BuyerData, date, money } from "@/components/dashboard/buyer-dashboard";
import type { InvoiceOrder } from "@/components/dashboard/order-invoice";
import { apiFetch } from "@/lib/api";

const colors = {
  pending: "warning", confirmed: "success", dispatched: "accent",
  delivered: "default", cancelled: "danger", failed: "danger",
} as const;

type Order = {
  _id: string;
  batchTitle: string;
  image: string;
  farmName: string;
  harvestDate: string;
  quantityKg: number;
  totalAmount: number;
  status: keyof typeof colors;
  paymentStatus: "paid" | "unpaid" | "refund_pending" | "refunded";
  canPay: boolean;
};

function Batch({ order }: { order: Order }) {
  return (
    <div className="flex min-w-36 items-center gap-3">
      {/* Batch photos use externally hosted URLs. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={order.image} alt="" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-lg bg-green-50 object-cover" />
      <div><p className="break-words font-semibold text-green-950">{order.batchTitle}</p><p className="text-sm text-gray-600">{order.farmName}</p></div>
    </div>
  );
}

function Badges({ order }: { order: Order }) {
  return (
    <div className="flex flex-wrap gap-1.5 whitespace-nowrap">
      <Chip variant="soft" color={colors[order.status]} className={order.status === "cancelled" ? "bg-orange-100 capitalize text-orange-900" : "capitalize"}>{order.status}</Chip>
      <Chip variant="soft" color={order.paymentStatus === "paid" ? "success" : order.paymentStatus === "refund_pending" ? "warning" : "default"} className="capitalize">
        {order.paymentStatus.replaceAll("_", " ")}
      </Chip>
    </div>
  );
}

function Actions({ order }: { order: Order }) {
  const [downloading, setDownloading] = useState(false);

  async function downloadInvoice() {
    if (downloading) return;
    setDownloading(true);
    try {
      const details = await apiFetch<InvoiceOrder>(`/orders/${order._id}`);
      if (details.paymentStatus !== "paid") throw new Error("Invoices are available for paid orders only.");
      const { downloadOrderInvoice } = await import("@/components/dashboard/order-invoice");
      await downloadOrderInvoice(details);
    } catch (error) {
      toast.danger(error instanceof Error ? error.message : "Could not download the invoice.");
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {order.canPay && <PayNowButton orderId={order._id} label={order.status === "pending" ? "Pay Now" : "Retry payment"} />}
      {order.paymentStatus === "paid" && (
        <Button type="button" size="sm" variant="outline" isDisabled={downloading} aria-busy={downloading} onPress={downloadInvoice} className="border-green-300 text-green-900 hover:bg-green-50">
          {downloading ? <Spinner size="sm" color="current" aria-hidden /> : <FiDownload aria-hidden />}
          {downloading ? "Preparing invoice..." : "Download Invoice"}
        </Button>
      )}
      <Link href={{ pathname: "/payment/success", query: { orderId: order._id } }} className="whitespace-nowrap text-sm font-semibold text-green-800 underline">
        Payment details
      </Link>
    </div>
  );
}

export default function MyOrders() {
  const [status, setStatus] = useState("");
  return (
    <section className="space-y-4">
      <h1 className="flex items-center gap-2 text-2xl font-bold text-green-950"><FiShoppingBag aria-hidden /> My Orders</h1>
      <label className="block text-sm font-semibold text-green-950">
        Order status
        <select value={status} onChange={(event) => setStatus(event.target.value)} className="ml-3 rounded-lg border border-input bg-white px-3 py-2 capitalize focus-visible:outline-2 focus-visible:outline-ring">
          <option value="">All</option>
          {Object.keys(colors).map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      </label>
      <BuyerData<Order[]> path="/orders/my-orders" empty="You have no pre-orders yet.">
        {(orders) => {
          const visible = orders.filter((order) => !status || order.status === status);
          if (!visible.length) return <p>No orders match this status.</p>;
          return (
            <>
              <ul className="space-y-3 sm:hidden">
                {visible.map((order) => (
                  <li key={order._id} className="space-y-3 rounded-xl border border-green-100 bg-white p-4">
                    <Batch order={order} />
                    <p className="text-sm text-gray-700">{order.quantityKg} kg · {money.format(order.totalAmount)}</p>
                    <p className="text-sm text-gray-700">Harvest {date.format(new Date(order.harvestDate))}</p>
                    <Badges order={order} />
                    <Actions order={order} />
                  </li>
                ))}
              </ul>
              <div className="hidden sm:block">
                <Table variant="secondary">
                  <Table.ScrollContainer>
                    <Table.Content aria-label="My orders" className="min-w-[780px]">
                      <Table.Header>
                        {["Batch / Farm", "Quantity", "Total", "Harvest date", "Order / Payment", "Actions"].map((label, index) => (
                          <Table.Column key={label} isRowHeader={index === 0}>{label}</Table.Column>
                        ))}
                      </Table.Header>
                      <Table.Body>
                        {visible.map((order) => (
                          <Table.Row key={order._id} id={order._id}>
                            <Table.Cell><Batch order={order} /></Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{order.quantityKg} kg</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{money.format(order.totalAmount)}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{date.format(new Date(order.harvestDate))}</Table.Cell>
                            <Table.Cell><Badges order={order} /></Table.Cell>
                            <Table.Cell><Actions order={order} /></Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table.Content>
                  </Table.ScrollContainer>
                </Table>
              </div>
            </>
          );
        }}
      </BuyerData>
    </section>
  );
}
