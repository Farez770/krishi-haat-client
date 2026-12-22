"use client";

import Link from "next/link";

import { useEffect, useRef, useState } from "react";
import { Alert, Button, Chip, Label, ListBox, Modal, Select, Spinner, Table, toast } from "@heroui/react";
import { FiActivity, FiClipboard, FiEdit2, FiPackage, FiRefreshCw, FiTrash2, FiTruck } from "react-icons/fi";
import EditBatchModal from "@/components/dashboard/edit-batch-modal";
import { apiFetch } from "@/lib/api";
import type { BatchStatus, HarvestBatch } from "@/types/batch";

const statusColors = {
  open: "success",
  dispatched: "accent",
  delivered: "default",
  cancelled: "danger",
} as const satisfies Record<BatchStatus, string>;

type NextStatus = Exclude<BatchStatus, "open">;
const nextStatuses: Record<BatchStatus, NextStatus[]> = {
  open: ["dispatched", "cancelled"],
  dispatched: ["delivered"],
  delivered: [],
  cancelled: [],
};
const statusLabels: Record<NextStatus, string> = {
  dispatched: "Mark as dispatched",
  cancelled: "Cancel batch",
  delivered: "Mark as delivered",
};

type BatchAction = { type: "delete" | "status"; batch: HarvestBatch };

const columns = ["Batch", "Crop", "District", "Harvest date", "Price / kg", "Sold / total", "Status", "Actions"];
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeZone: "UTC",
});
const amountFormat = new Intl.NumberFormat("en-BD", { maximumFractionDigits: 3 });
const actionButtonClass = "inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium whitespace-nowrap transition-colors [&_svg]:size-3.5 [&_svg]:shrink-0";

export default function MyBatches({ canUploadImage }: { canUploadImage: boolean }) {
  const [batches, setBatches] = useState<HarvestBatch[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refresh, setRefresh] = useState(0);
  const [editingBatch, setEditingBatch] = useState<HarvestBatch | null>(null);
  const [action, setAction] = useState<BatchAction | null>(null);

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
                        {amountFormat.format(batch.totalKg - batch.availableKg)} / {amountFormat.format(batch.totalKg)} kg
                        <p className="text-xs text-gray-600">{amountFormat.format(batch.availableKg)} kg available</p>
                      </Table.Cell>
                      <Table.Cell>
                        <Chip color={statusColors[batch.status]} variant="soft" className="capitalize">{batch.status}</Chip>
                      </Table.Cell>
                      <Table.Cell>
                        <div className="flex min-w-56 flex-wrap items-center gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            isDisabled={!canUploadImage || batch.status !== "open"}
                            onPress={() => setEditingBatch(batch)}
                            aria-label={`Edit ${batch.title}`}
                            className={`${actionButtonClass} border-green-300 bg-white text-green-950 enabled:hover:bg-green-50`}
                          >
                            <FiEdit2 aria-hidden /> Edit
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            isDisabled={!canUploadImage || nextStatuses[batch.status].length === 0}
                            onPress={() => setAction({ type: "status", batch })}
                            aria-label={`Update status for ${batch.title}`}
                            className={`${actionButtonClass} border-amber-400 bg-amber-50 text-amber-950 enabled:hover:bg-amber-100`}
                          >
                            <FiActivity aria-hidden /> Update Status
                          </Button>
                          <Link
                            href={`/dashboard/operator/my-batches/${batch._id}`}
                            className={`${actionButtonClass} border-green-300 bg-green-50 text-green-900 hover:bg-green-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                          >
                            <FiClipboard aria-hidden /> View Orders
                          </Link>
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            isDisabled={!canUploadImage || batch.availableKg < batch.totalKg}
                            onPress={() => setAction({ type: "delete", batch })}
                            aria-label={`Delete ${batch.title}`}
                            aria-describedby={batch.availableKg < batch.totalKg ? `sold-stock-${batch._id}` : undefined}
                            className={`${actionButtonClass} border-red-300 bg-red-50 text-red-800 enabled:hover:bg-red-100`}
                          >
                            <FiTrash2 aria-hidden /> Delete
                          </Button>
                          {batch.availableKg < batch.totalKg && (
                            <span id={`sold-stock-${batch._id}`} className="sr-only">
                              Some stock has already been sold.
                            </span>
                          )}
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
      {action && (
        <BatchActionModal
          action={action}
          onClose={() => setAction(null)}
          onUpdated={reload}
        />
      )}
    </section>
  );
}

function BatchActionModal({
  action,
  onClose,
  onUpdated,
}: {
  action: BatchAction;
  onClose: () => void;
  onUpdated: () => void;
}) {
  const { batch, type } = action;
  const isDelete = type === "delete";
  const options = nextStatuses[batch.status];
  const [nextStatus, setNextStatus] = useState<NextStatus | null>(
    options.length === 1 ? options[0] : null,
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitting = useRef(false);
  const canConfirm = isDelete
    ? batch.availableKg >= batch.totalKg
    : nextStatus !== null && options.includes(nextStatus);

  async function confirm() {
    if (submitting.current || !canConfirm) return;
    submitting.current = true;
    setIsSubmitting(true);

    try {
      if (isDelete) {
        await apiFetch(`/batches/${batch._id}`, { method: "DELETE" });
        toast.success("Harvest batch deleted successfully.");
      } else {
        await apiFetch(`/batches/${batch._id}/status`, {
          method: "PATCH",
          body: JSON.stringify({ status: nextStatus }),
        });
        toast.success("Harvest batch status updated successfully.");
      }
      onClose();
      onUpdated();
    } catch (error) {
      const fallback = isDelete ? "Could not delete the harvest batch." : "Could not update the harvest batch status.";
      toast.danger(error instanceof Error && error.message ? error.message : fallback);
    } finally {
      submitting.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <Modal>
      <Modal.Backdrop
        isOpen
        onOpenChange={(open) => { if (!open && !submitting.current) onClose(); }}
        isDismissable={!isSubmitting}
        isKeyboardDismissDisabled={isSubmitting}
        variant="blur"
      >
        <Modal.Container size="sm" placement="center" scroll="inside">
          <Modal.Dialog>
            <Modal.CloseTrigger isDisabled={isSubmitting} />
            <Modal.Header>
              <Modal.Icon className={isDelete ? "bg-red-100 text-red-700" : "bg-green-100 text-green-800"}>
                {isDelete ? <FiTrash2 aria-hidden /> : <FiTruck aria-hidden />}
              </Modal.Icon>
              <Modal.Heading>{isDelete ? "Delete harvest batch" : "Update batch status"}</Modal.Heading>
              <p className="break-words text-sm font-semibold text-green-950">{batch.title}</p>
            </Modal.Header>
            <Modal.Body>
              {isDelete ? (
                <p className="text-sm text-gray-700">This permanently deletes the batch.</p>
              ) : (
                <div className="space-y-3">
                  <p className="text-sm text-gray-700">
                    Current status: <span className="font-semibold capitalize">{batch.status}</span>
                  </p>
                  <Select
                    value={nextStatus}
                    onChange={(key) => setNextStatus(options.find((status) => status === key) ?? null)}
                    isDisabled={isSubmitting}
                    placeholder="Choose a status"
                    fullWidth
                  >
                    <Label>New status</Label>
                    <Select.Trigger><Select.Value /><Select.Indicator /></Select.Trigger>
                    <Select.Popover>
                      <ListBox>
                        {options.map((status) => (
                          <ListBox.Item key={status} id={status}>
                            {statusLabels[status]}<ListBox.ItemIndicator />
                          </ListBox.Item>
                        ))}
                      </ListBox>
                    </Select.Popover>
                  </Select>
                  {nextStatus === "cancelled" && (
                    <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
                      Cancelling is permanent. Paid orders will move to Refund Pending.
                    </p>
                  )}
                </div>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button type="button" variant="outline" onPress={onClose} isDisabled={isSubmitting}>Go back</Button>
              <Button
                type="button"
                onPress={confirm}
                isDisabled={!canConfirm || isSubmitting}
                aria-busy={isSubmitting}
                variant={isDelete || nextStatus === "cancelled" ? "danger" : "primary"}
              >
                {isSubmitting ? (
                  <>
                    <Spinner size="sm" color="current" aria-hidden />
                    {isDelete ? "Deleting..." : "Updating..."}
                  </>
                ) : isDelete ? "Delete batch" : "Confirm status change"}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
