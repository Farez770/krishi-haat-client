"use client";

import { useEffect, useState } from "react";
import { Alert, Button, Chip, Spinner, Table } from "@heroui/react";
import { FiEdit2, FiPackage, FiRefreshCw } from "react-icons/fi";
import EditBatchModal from "@/components/dashboard/edit-batch-modal";
import { apiFetch } from "@/lib/api";
import type { BatchStatus, HarvestBatch } from "@/types/batch";

const statusColors = {
  open: "success",
  dispatched: "accent",
  delivered: "default",
  cancelled: "danger",
} as const satisfies Record<BatchStatus, string>;

const columns = ["Batch", "Crop", "District", "Harvest date", "Price / kg", "Available / total", "Status", "Actions"];
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const amountFormat = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 3 });

export default function MyBatches({ canUploadImage }: { canUploadImage: boolean }) {
  const [batches, setBatches] = useState<HarvestBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [editingBatch, setEditingBatch] = useState<HarvestBatch | null>(null);

  function reload() {
    setLoading(true);
    setError("");
    setRefresh((current) => current + 1);
  }

  useEffect(() => {
    let cancelled = false;

    async function loadBatches() {
      try {
        const data = await apiFetch<HarvestBatch[]>("/batches/my-batches");
        if (!cancelled) setBatches(data);
      } catch (error) {
        if (!cancelled) {
          setError(error instanceof Error ? error.message : "Could not load your harvest batches.");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadBatches();
    return () => { cancelled = true; };
  }, [refresh]);

  return (
    <section className="min-w-0 space-y-6">
      <div className="rounded-3xl bg-green-900 p-6 text-white sm:p-8">
        <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
          <FiPackage className="shrink-0 text-lime-200" aria-hidden />
          My Batches
        </h1>
        <p className="mt-2 text-sm text-green-50">View your harvest batches and edit open batches.</p>
      </div>

      {loading ? (
        <div role="status" className="flex items-center justify-center gap-3 rounded-2xl border border-green-900/10 bg-white p-10 text-sm text-green-900">
          <Spinner size="sm" color="current" aria-hidden />
          Loading batches...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-green-900/10 bg-white p-6">
          <Alert status="danger">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Could not load batches</Alert.Title>
              <Alert.Description>{error}</Alert.Description>
            </Alert.Content>
          </Alert>
          <Button type="button" variant="outline" size="sm" onPress={reload} className="mt-4">
            <FiRefreshCw aria-hidden /> Try again
          </Button>
        </div>
      ) : batches.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-green-300 bg-green-50/60 p-8 text-center">
          <h2 className="font-semibold text-green-950">No harvest batches yet</h2>
          <Button type="button" variant="outline" size="sm" onPress={reload} className="mt-4">
            <FiRefreshCw aria-hidden /> Refresh list
          </Button>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-green-900/10 bg-white shadow-sm">
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="My harvest batches" className="min-w-[1000px]">
                <Table.Header>
                  {columns.map((column) => (
                    <Table.Column key={column} isRowHeader={column === "Batch"} className="whitespace-nowrap bg-green-50/80 text-green-900">
                      {column}
                    </Table.Column>
                  ))}
                </Table.Header>
                <Table.Body>
                  {batches.map((batch) => (
                    <Table.Row key={batch._id} id={batch._id}>
                      <Table.Cell>
                        <div className="flex min-w-40 items-center gap-3">
                          {/* Batch images use externally hosted URLs. */}
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={batch.image} alt="" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-lg bg-green-50 object-cover" />
                          <span className="font-semibold text-green-950">{batch.title}</span>
                        </div>
                      </Table.Cell>
                      <Table.Cell>{batch.cropName}</Table.Cell>
                      <Table.Cell>{batch.district}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap">{dateFormat.format(new Date(batch.harvestDate))}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap">৳{amountFormat.format(batch.pricePerKg)}</Table.Cell>
                      <Table.Cell className="whitespace-nowrap">
                        {amountFormat.format(batch.availableKg)} / {amountFormat.format(batch.totalKg)} kg
                      </Table.Cell>
                      <Table.Cell>
                        <Chip color={statusColors[batch.status]} variant="soft" className="capitalize">{batch.status}</Chip>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex flex-wrap gap-1.5">
                          <Button type="button" size="sm" variant="outline" isDisabled={batch.status !== "open"} onPress={() => setEditingBatch(batch)} aria-label={`Edit ${batch.title}`}>
                            <FiEdit2 aria-hidden /> Edit
                          </Button>
                          <Button type="button" size="sm" variant="ghost" isDisabled>Update Status</Button>
                          <Button type="button" size="sm" variant="ghost" isDisabled>View Orders</Button>
                          <Button type="button" size="sm" variant="ghost" isDisabled>Delete</Button>
                        </div>
                      </Table.Cell>
                    </Table.Row>
                  ))}
                </Table.Body>
              </Table.Content>
            </Table.ScrollContainer>
          </Table>
        </div>
      )}

      {editingBatch && (
        <EditBatchModal
          batch={editingBatch}
          canUploadImage={canUploadImage}
          onClose={() => setEditingBatch(null)}
          onUpdated={reload}
        />
      )}
    </section>
  );
}
