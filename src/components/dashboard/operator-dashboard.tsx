"use client";

import Link from "next/link";
import { Chip, Table } from "@heroui/react";
import { FiAlertTriangle, FiArrowLeft, FiBarChart2 } from "react-icons/fi";
import { BuyerData as DashboardData, money } from "@/components/dashboard/buyer-dashboard";

type Metric = [label: string, value: string | number];

export function OperatorVerificationWarning() {
  return (
    <div className="flex items-start gap-3 rounded-2xl border-2 border-amber-600 bg-amber-100 p-5 text-amber-950 sm:p-6">
      <FiAlertTriangle className="mt-0.5 size-6 shrink-0 text-amber-900" aria-hidden />
      <div>
        <h2 className="text-lg font-bold">Account Verification Required</h2>
        <p className="mt-1 text-sm leading-6">
          Your operator account is awaiting admin approval. An admin must verify your account before you can create harvest batches.
        </p>
      </div>
    </div>
  );
}

function Metrics({ values }: { values: Metric[] }) {
  return (
    <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-5">
      {values.map(([label, value]) => (
        <div key={label} className="min-w-0 rounded-2xl border border-green-100 bg-white p-4">
          <FiBarChart2 className="size-5 text-green-800" aria-hidden />
          <dt className="mt-2 text-sm text-gray-600">{label}</dt>
          <dd className="break-words text-xl font-bold text-green-950">{typeof value === "number" ? value.toLocaleString("en-BD") : value}</dd>
        </div>
      ))}
    </dl>
  );
}

type Stats = {
  totalBatches: number;
  openBatches: number;
  totalOrders: number;
  totalKgSold: number;
  totalRevenue: number;
};

export function OperatorStats() {
  return (
    <DashboardData<Stats> path="/operator/stats">
      {(stats) => <Metrics values={[
        ["Total Batches", stats.totalBatches],
        ["Open Batches", stats.openBatches],
        ["Total Orders", stats.totalOrders],
        ["Total Kg Sold", stats.totalKgSold],
        ["Total Revenue", money.format(stats.totalRevenue)],
      ]} />}
    </DashboardData>
  );
}

type BatchOrders = {
  batchTitle: string;
  summary: Pick<Stats, "totalOrders" | "totalKgSold" | "totalRevenue"> & { availableKg: number };
  orders: {
    _id: string;
    buyerName: string;
    buyerPhone: string;
    deliveryDistrict: string;
    deliveryAddress: string;
    quantityKg: number;
    totalAmount: number;
    status: "pending" | "confirmed" | "dispatched" | "delivered" | "cancelled" | "failed";
    paymentStatus: "unpaid" | "paid" | "refund_pending" | "refunded";
  }[];
};

const colors = {
  pending: "warning", confirmed: "success", dispatched: "accent",
  delivered: "default", cancelled: "danger", failed: "danger",
} as const;

export function OperatorBatchOrders({ batchId }: { batchId: string }) {
  return (
    <section className="min-w-0 space-y-5">
      <Link href="/dashboard/operator/my-batches" className="inline-flex items-center gap-2 text-sm font-semibold text-green-800">
        <FiArrowLeft aria-hidden /> Back to My Batches
      </Link>
      <h1 className="text-2xl font-bold text-green-950">Batch Orders</h1>
      <DashboardData<BatchOrders> path={`/batches/${batchId}/orders`}>
        {({ batchTitle, summary, orders }) => (
          <>
            <h2 className="break-words text-lg font-semibold text-green-950">{batchTitle}</h2>
            <Metrics values={[
              ["Total Orders", summary.totalOrders],
              ["Kg Sold", summary.totalKgSold],
              ["Kg Left", summary.availableKg],
              ["Batch Revenue", money.format(summary.totalRevenue)],
            ]} />
            {!orders.length ? (
              <p className="rounded-2xl border border-green-100 bg-white p-4">This batch has no orders yet.</p>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-green-100 bg-white">
                <Table variant="secondary">
                  <Table.ScrollContainer>
                    <Table.Content aria-label="Orders for this harvest batch" className="min-w-[780px]">
                      <Table.Header>
                        {["Buyer", "Delivery", "Quantity", "Amount", "Order Status", "Payment Status"].map((label, index) => (
                          <Table.Column key={label} isRowHeader={index === 0}>{label}</Table.Column>
                        ))}
                      </Table.Header>
                      <Table.Body>
                        {orders.map((order) => (
                          <Table.Row key={order._id} id={order._id}>
                            <Table.Cell><strong>{order.buyerName}</strong><p className="text-sm text-gray-600">{order.buyerPhone}</p></Table.Cell>
                            <Table.Cell><strong>{order.deliveryDistrict}</strong><p className="max-w-56 break-words text-sm text-gray-600">{order.deliveryAddress}</p></Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{order.quantityKg} kg</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{money.format(order.totalAmount)}</Table.Cell>
                            <Table.Cell><Chip variant="soft" color={colors[order.status]} className="capitalize">{order.status}</Chip></Table.Cell>
                            <Table.Cell><Chip variant="soft" color={order.paymentStatus === "paid" ? "success" : order.paymentStatus === "refund_pending" ? "warning" : "default"} className="whitespace-nowrap capitalize">{order.paymentStatus.replaceAll("_", " ")}</Chip></Table.Cell>
                          </Table.Row>
                        ))}
                      </Table.Body>
                    </Table.Content>
                  </Table.ScrollContainer>
                </Table>
              </div>
            )}
          </>
        )}
      </DashboardData>
    </section>
  );
}
