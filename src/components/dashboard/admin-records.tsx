"use client";

import { useState } from "react";
import { Chip, Table } from "@heroui/react";
import { BuyerData as DashboardData, date, money } from "@/components/dashboard/buyer-dashboard";

const batchColors = { open: "success", dispatched: "accent", delivered: "default", cancelled: "danger" } as const;
const paymentColors = { VALID: "success", FAILED: "danger", CANCELLED: "warning" } as const;

type Batch = {
  _id: string;
  title: string;
  operatorName: string;
  operatorEmail: string;
  cropName: string;
  harvestDate: string;
  soldKg: number;
  totalKg: number;
  status: keyof typeof batchColors;
};
type Payment = {
  _id: string;
  tranId: string;
  buyerEmail: string;
  operatorEmail: string;
  cropName: string;
  amount: number;
  cardType?: string;
  status: keyof typeof paymentColors;
  createdAt: string;
};

function StatusFilter({ options, status, onChange }: {
  options: string[];
  status: string;
  onChange: (status: string) => void;
}) {
  return (
    <label className="block text-sm font-semibold text-green-950">
      Status
      <select className="ml-3 rounded-lg border border-input bg-white px-3 py-2 capitalize focus-visible:outline-2 focus-visible:outline-ring" value={status} onChange={(event) => onChange(event.target.value)}>
        <option value="">All statuses</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export function AdminBatches() {
  const [status, setStatus] = useState("");
  const path = status ? `/admin/batches?status=${encodeURIComponent(status)}` : "/admin/batches";
  return (
    <section className="min-w-0 space-y-4">
      <h1 className="text-2xl font-bold text-green-950">All Batches</h1>
      <StatusFilter options={Object.keys(batchColors)} status={status} onChange={setStatus} />
      <DashboardData<Batch[]> key={path} path={path} empty="No batches match this status.">
        {(batches) => (
          <div className="overflow-hidden rounded-2xl border border-green-100 bg-white">
            <Table variant="secondary">
              <Table.ScrollContainer>
                <Table.Content aria-label="All harvest batches" className="min-w-[740px]">
                  <Table.Header>
                    {["Batch", "Operator", "Crop", "Harvest Date", "Sold / Total", "Status"].map((title, index) => (
                      <Table.Column key={title} isRowHeader={index === 0}>{title}</Table.Column>
                    ))}
                  </Table.Header>
                  <Table.Body>
                    {batches.map((batch) => (
                      <Table.Row id={batch._id} key={batch._id}>
                        <Table.Cell><strong>{batch.title}</strong></Table.Cell>
                        <Table.Cell><p>{batch.operatorName}</p><p className="text-sm text-gray-600">{batch.operatorEmail}</p></Table.Cell>
                        <Table.Cell>{batch.cropName}</Table.Cell>
                        <Table.Cell className="whitespace-nowrap">{date.format(new Date(batch.harvestDate))}</Table.Cell>
                        <Table.Cell className="whitespace-nowrap">{batch.soldKg} / {batch.totalKg} kg</Table.Cell>
                        <Table.Cell><Chip color={batchColors[batch.status]} variant="soft" className="capitalize">{batch.status}</Chip></Table.Cell>
                      </Table.Row>
                    ))}
                  </Table.Body>
                </Table.Content>
              </Table.ScrollContainer>
            </Table>
          </div>
        )}
      </DashboardData>
    </section>
  );
}

export function AdminTransactions() {
  const [status, setStatus] = useState("");
  const path = status ? `/admin/payments?status=${encodeURIComponent(status)}` : "/admin/payments";
  return (
    <section className="min-w-0 space-y-4">
      <h1 className="text-2xl font-bold text-green-950">Transactions</h1>
      <StatusFilter options={Object.keys(paymentColors)} status={status} onChange={setStatus} />
      <DashboardData<{ payments: Payment[]; totalValidRevenue: number }> key={path} path={path}>
        {({ payments, totalValidRevenue }) => (
          <>
            <div className="rounded-2xl border border-green-100 bg-white p-4">
              <p className="text-sm font-semibold text-gray-700">Total VALID revenue</p>
              <p className="text-2xl font-bold text-green-950">{money.format(totalValidRevenue)}</p>
            </div>
            {payments.length === 0 ? (
              <p className="rounded-xl border border-green-100 bg-white p-4">No transactions match this status.</p>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-green-100 bg-white">
                <Table variant="secondary">
                  <Table.ScrollContainer>
                    <Table.Content aria-label="Transactions" className="min-w-[960px]">
                      <Table.Header>
                        {["Transaction ID", "Buyer", "Operator", "Crop", "Amount", "Method", "Status", "Date"].map((title, index) => (
                          <Table.Column key={title} isRowHeader={index === 0}>{title}</Table.Column>
                        ))}
                      </Table.Header>
                      <Table.Body>
                        {payments.map((payment) => (
                          <Table.Row id={payment._id} key={payment._id}>
                            <Table.Cell>{payment.tranId}</Table.Cell>
                            <Table.Cell>{payment.buyerEmail}</Table.Cell>
                            <Table.Cell>{payment.operatorEmail}</Table.Cell>
                            <Table.Cell>{payment.cropName}</Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{money.format(payment.amount)}</Table.Cell>
                            <Table.Cell className="capitalize">{payment.cardType ?? "Stripe Checkout"}</Table.Cell>
                            <Table.Cell><Chip color={paymentColors[payment.status]} variant="soft">{payment.status}</Chip></Table.Cell>
                            <Table.Cell className="whitespace-nowrap">{date.format(new Date(payment.createdAt))}</Table.Cell>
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
