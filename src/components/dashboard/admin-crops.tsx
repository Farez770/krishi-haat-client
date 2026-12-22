"use client";

import { useEffect, useRef, useState } from "react";
import { Alert, Button, Chip, Modal, Spinner, Table, toast } from "@heroui/react";
import { FaSeedling } from "react-icons/fa6";
import {
  FiEdit2,
  FiLoader,
  FiPlus,
  FiPower,
  FiRefreshCw,
  FiTrash2,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import AddCropModal from "@/components/dashboard/add-crop-modal";
import EditCropModal from "@/components/dashboard/edit-crop-modal";

type Crop = {
  _id: string;
  name: string;
  category: string;
  image: string;
  season: string;
  description?: string;
  isActive: boolean;
};

const columnClass =
  "whitespace-nowrap bg-green-50/80 text-green-900/75";

function getErrorMessage(error: unknown) {
  return error instanceof Error && error.message
    ? error.message
    : "Could not load crops.";
}

export default function AdminCrops() {
  const [crops, setCrops] = useState<Crop[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingCrop, setEditingCrop] = useState<Crop | null>(null);
  const [statusCrop, setStatusCrop] = useState<Crop | null>(null);
  const [deletingCrop, setDeletingCrop] = useState<Crop | null>(null);

  async function loadCrops() {
    setLoading(true);
    setError(null);

    try {
      const data = await apiFetch<Crop[]>("/crops/all");
      setCrops(Array.isArray(data) ? data : []);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialCrops() {
      try {
        const data = await apiFetch<Crop[]>("/crops/all");
        if (!cancelled) setCrops(Array.isArray(data) ? data : []);
      } catch (caughtError) {
        if (!cancelled) setError(getErrorMessage(caughtError));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitialCrops();

    return () => {
      cancelled = true;
    };
  }, []);

  const activeCount = crops.filter((crop) => crop.isActive).length;
  const summary = [
    { label: "Total Crops", count: crops.length },
    { label: "Active", count: activeCount },
    { label: "Inactive", count: crops.length - activeCount },
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-wrap items-start justify-between gap-4 rounded-[24px] bg-[#14532d] p-6 text-white sm:p-8">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-lime-200">
            <FaSeedling className="size-4" aria-hidden />
            Admin · Crop management
          </p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Manage Crops
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
            Maintain the master crop list used by harvest batches. Active crops
            are available to verified operators when they create a batch.
          </p>
        </div>

        <Button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="h-11 rounded-xl bg-white px-5 text-sm font-semibold text-green-950 hover:bg-green-50"
        >
          <FiPlus aria-hidden />
          Add Crop
        </Button>
      </div>

      {!loading && !error && (
        <dl aria-label="Crop summary" className="grid grid-cols-3 gap-2 sm:gap-4">
          {summary.map(({ label, count }) => (
            <div key={label} className="min-w-0 rounded-xl border border-green-200 bg-white px-2.5 py-3 sm:px-4">
              <dt className="text-xs font-medium text-green-900 sm:text-sm">{label}</dt>
              <dd className="mt-1 break-words text-lg font-bold tabular-nums text-green-950 sm:text-xl">
                {count.toLocaleString("en-BD")}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {/* Loading state */}
      {loading ? (
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-3 py-10 text-center"
          >
            <Spinner size="lg" color="current" className="text-green-700" aria-hidden />
            <p className="text-sm font-medium text-green-900">Loading crops...</p>
          </div>
        </div>
      ) : error ? (
        /* Error state */
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <Alert status="danger" className="rounded-xl">
            <Alert.Indicator />
            <Alert.Content>
              <Alert.Title>Could not load crops</Alert.Title>
              <Alert.Description>{error}</Alert.Description>
            </Alert.Content>
          </Alert>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={loadCrops}
            className="mt-4 rounded-lg border-green-300 text-green-800"
          >
            <FiRefreshCw aria-hidden />
            Try Again
          </Button>
        </div>
      ) : crops.length === 0 ? (
        /* Empty state */
        <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center rounded-xl border border-dashed border-green-300 bg-green-50/60 px-4 py-10 text-center">
            <span className="grid size-12 place-items-center rounded-2xl bg-green-100 text-green-800">
              <FaSeedling className="size-5" aria-hidden />
            </span>
            <h2 className="mt-3 text-base font-semibold text-green-950">
              No crops yet
            </h2>
            <p className="mt-1 max-w-md text-sm leading-6 text-gray-700">
              No crops have been added yet. Once crops are created, they will
              appear in this table.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={loadCrops}
              className="mt-4 rounded-lg border-green-300 text-green-800"
            >
              <FiRefreshCw aria-hidden />
              Refresh list
            </Button>
          </div>
        </div>
      ) : (
        /* Crops table */
        <div className="overflow-hidden rounded-2xl border border-green-900/10 bg-white shadow-sm">
          <Table variant="secondary">
            <Table.ScrollContainer>
              <Table.Content aria-label="Crops list" className="min-w-[860px]">
                <Table.Header>
                  <Table.Column className={columnClass}>Image</Table.Column>
                  <Table.Column isRowHeader className={columnClass}>
                    Name
                  </Table.Column>
                  <Table.Column className={columnClass}>Category</Table.Column>
                  <Table.Column className={columnClass}>Season</Table.Column>
                  <Table.Column className={columnClass}>Status</Table.Column>
                  <Table.Column className={`${columnClass} text-right`}>
                    Actions
                  </Table.Column>
                </Table.Header>

                <Table.Body>
                  {crops.map((crop) => (
                    <Table.Row key={crop._id} id={crop._id}>
                      <Table.Cell>
                        {/* Crop images can be any admin-entered URL, so next/image remote hosts are not configured. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={crop.image}
                          alt={crop.name}
                          width={56}
                          height={56}
                          loading="lazy"
                          className="size-14 rounded-xl border border-green-900/10 bg-green-50 object-cover"
                        />
                      </Table.Cell>

                      <Table.Cell className="font-normal">
                        <div className="min-w-[11rem]">
                          <p className="font-semibold text-green-950">
                            {crop.name}
                          </p>
                          {crop.description ? (
                            <p className="mt-0.5 line-clamp-2 max-w-xs text-xs leading-5 text-gray-700">
                              {crop.description}
                            </p>
                          ) : null}
                        </div>
                      </Table.Cell>

                      <Table.Cell className="whitespace-nowrap text-gray-700">
                        {crop.category}
                      </Table.Cell>

                      <Table.Cell className="whitespace-nowrap text-gray-700">
                        {crop.season}
                      </Table.Cell>

                      <Table.Cell>
                        <Chip
                          color={crop.isActive ? "success" : "default"}
                          variant="soft"
                          className="font-semibold"
                        >
                          {crop.isActive ? "Active" : "Inactive"}
                        </Chip>
                      </Table.Cell>

                      <Table.Cell>
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            type="button"
                            isIconOnly
                            size="sm"
                            variant="ghost"
                            onClick={() => setEditingCrop(crop)}
                            aria-label={`Edit ${crop.name}`}
                            className="size-9 rounded-lg border border-green-900/10 bg-white text-green-800 hover:bg-green-50"
                          >
                            <FiEdit2 aria-hidden />
                          </Button>

                          <Button
                            type="button"
                            isIconOnly
                            size="sm"
                            variant="ghost"
                            onClick={() => setStatusCrop(crop)}
                            aria-label={`${crop.isActive ? "Deactivate" : "Activate"} ${crop.name}`}
                            className={
                              crop.isActive
                                ? "size-9 rounded-lg border border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100"
                                : "size-9 rounded-lg border border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                            }
                          >
                            <FiPower aria-hidden />
                          </Button>

                          <Button
                            type="button"
                            isIconOnly
                            size="sm"
                            variant="ghost"
                            onClick={() => setDeletingCrop(crop)}
                            aria-label={`Delete ${crop.name}`}
                            className="size-9 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100"
                          >
                            <FiTrash2 aria-hidden />
                          </Button>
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

      <AddCropModal
        isOpen={isAddModalOpen}
        onOpenChange={setIsAddModalOpen}
        onCreated={loadCrops}
      />

      {editingCrop ? (
        <EditCropModal
          key={editingCrop._id}
          crop={editingCrop}
          onClose={() => setEditingCrop(null)}
          onUpdated={loadCrops}
        />
      ) : null}

      {statusCrop ? (
        <CropStatusModal
          key={statusCrop._id}
          crop={statusCrop}
          onClose={() => setStatusCrop(null)}
          onUpdated={loadCrops}
        />
      ) : null}

      {deletingCrop ? (
        <CropDeleteModal
          key={deletingCrop._id}
          crop={deletingCrop}
          onClose={() => setDeletingCrop(null)}
          onDeleted={loadCrops}
        />
      ) : null}
    </div>
  );
}

type CropStatusModalProps = {
  crop: Crop;
  onClose: () => void;
  onUpdated: () => void | Promise<void>;
};

// One reusable confirmation modal for both Activate and Deactivate.
function CropStatusModal({ crop, onClose, onUpdated }: CropStatusModalProps) {
  const isDeactivating = crop.isActive;
  const actionLabel = isDeactivating ? "Deactivate" : "Activate";
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  function handleOpenChange(open: boolean) {
    // Do not dismiss the modal while the status update is running.
    if (!open && isSubmitting) return;
    if (!open) onClose();
  }

  async function handleConfirm() {
    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      await apiFetch<{ message?: string }>(`/crops/${crop._id}`, {
        method: "PATCH",
        body: JSON.stringify({ isActive: !crop.isActive }),
      });

      toast.success(
        isDeactivating
          ? "Crop deactivated successfully."
          : "Crop activated successfully.",
      );
      onClose();
      await onUpdated();
    } catch (caughtError) {
      toast.danger(
        caughtError instanceof Error && caughtError.message
          ? caughtError.message
          : "Could not update the crop status. Please try again.",
      );
      // Keep the modal open so the admin can try again.
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return (
    <Modal>
      <Modal.Backdrop
        isOpen
        onOpenChange={handleOpenChange}
        isDismissable={!isSubmitting}
        isKeyboardDismissDisabled={isSubmitting}
        variant="blur"
      >
        <Modal.Container size="md" placement="center" scroll="inside">
          <Modal.Dialog className="max-h-[calc(100dvh-2rem)] sm:max-w-md">
            <Modal.CloseTrigger isDisabled={isSubmitting} />

            <Modal.Header>
              <Modal.Icon
                className={
                  isDeactivating
                    ? "bg-amber-100 text-amber-700"
                    : "bg-green-100 text-green-800"
                }
              >
                <FiPower className="size-5" aria-hidden />
              </Modal.Icon>
              <Modal.Heading>{actionLabel} this crop?</Modal.Heading>
              <p className="text-sm leading-6 text-gray-700">
                {isDeactivating
                  ? "Inactive crops are hidden from the public crop list and cannot be used for new harvest batches."
                  : "Active crops are available in the public crop list and to verified operators when creating harvest batches."}
              </p>
            </Modal.Header>

            <Modal.Body>
              <div className="rounded-xl border border-green-900/10 bg-green-50/60 p-3">
                <div className="flex items-center gap-3">
                  {/* Crop images can be any admin-entered URL, so next/image remote hosts are not configured. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={crop.image}
                    alt={crop.name}
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-lg border border-green-900/10 bg-white object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-green-950">
                      {crop.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-700">
                      {crop.category} · {crop.season}
                    </p>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-sm leading-6 text-gray-700">
                {isDeactivating ? (
                  <>
                    Are you sure you want to deactivate{" "}
                    <span className="font-semibold text-green-950">
                      {crop.name}
                    </span>
                    ? It will be marked as inactive right away.
                  </>
                ) : (
                  <>
                    Are you sure you want to activate{" "}
                    <span className="font-semibold text-green-950">
                      {crop.name}
                    </span>
                    ? It will be marked as active right away.
                  </>
                )}
              </p>
            </Modal.Body>

            <Modal.Footer className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                slot="close"
                variant="secondary"
                isDisabled={isSubmitting}
                className="w-full rounded-xl sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleConfirm}
                isDisabled={isSubmitting}
                aria-busy={isSubmitting}
                className={
                  isDeactivating
                    ? "w-full rounded-xl bg-amber-600 text-white sm:w-auto"
                    : "w-full rounded-xl bg-green-800 text-white sm:w-auto"
                }
              >
                {isSubmitting ? (
                  <>
                    <FiLoader className="animate-spin" aria-hidden />
                    Updating...
                  </>
                ) : (
                  <>
                    <FiPower aria-hidden />
                    {actionLabel} Crop
                  </>
                )}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}

type CropDeleteModalProps = {
  crop: Crop;
  onClose: () => void;
  onDeleted: () => void | Promise<void>;
};

// Delete confirmation modal. The server refuses to delete crops used by batches.
function CropDeleteModal({ crop, onClose, onDeleted }: CropDeleteModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const deletingRef = useRef(false);

  function handleOpenChange(open: boolean) {
    // Do not dismiss the modal while the delete request is running.
    if (!open && isDeleting) return;
    if (!open) onClose();
  }

  async function handleDelete() {
    if (deletingRef.current) return;

    deletingRef.current = true;
    setIsDeleting(true);

    try {
      await apiFetch<{ message?: string }>(`/crops/${crop._id}`, {
        method: "DELETE",
      });

      toast.success("Crop deleted successfully.");
      onClose();
      await onDeleted();
    } catch (caughtError) {
      // Shows the server message, e.g. when a batch is still using this crop.
      toast.danger(
        caughtError instanceof Error && caughtError.message
          ? caughtError.message
          : "Could not delete the crop. Please try again.",
      );
      // Keep the modal open so the admin can cancel or try again.
    } finally {
      deletingRef.current = false;
      setIsDeleting(false);
    }
  }

  return (
    <Modal>
      <Modal.Backdrop
        isOpen
        onOpenChange={handleOpenChange}
        isDismissable={!isDeleting}
        isKeyboardDismissDisabled={isDeleting}
        variant="blur"
      >
        <Modal.Container size="md" placement="center" scroll="inside">
          <Modal.Dialog className="max-h-[calc(100dvh-2rem)] sm:max-w-md">
            <Modal.CloseTrigger isDisabled={isDeleting} />

            <Modal.Header>
              <Modal.Icon className="bg-red-100 text-red-600">
                <FiTrash2 className="size-5" aria-hidden />
              </Modal.Icon>
              <Modal.Heading>Delete this crop?</Modal.Heading>
              <p className="text-sm leading-6 text-gray-700">
                Crops that are used by one or more harvest batches cannot be
                deleted.
              </p>
            </Modal.Header>

            <Modal.Body>
              <div className="rounded-xl border border-green-900/10 bg-green-50/60 p-3">
                <div className="flex items-center gap-3">
                  {/* Crop images can be any admin-entered URL, so next/image remote hosts are not configured. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={crop.image}
                    alt={crop.name}
                    width={48}
                    height={48}
                    className="size-12 shrink-0 rounded-lg border border-green-900/10 bg-white object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-green-950">
                      {crop.name}
                    </p>
                    <p className="mt-0.5 text-xs text-gray-700">
                      {crop.category} · {crop.season}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-3 rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700">
                <p className="font-semibold">This action cannot be undone.</p>
                <p className="mt-1">
                  Deleting{" "}
                  <span className="font-semibold text-red-800">
                    {crop.name}
                  </span>{" "}
                  permanently removes it from the crop list. It will no longer
                  be available to admins or operators.
                </p>
              </div>
            </Modal.Body>

            <Modal.Footer className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <Button
                slot="close"
                variant="secondary"
                isDisabled={isDeleting}
                className="w-full rounded-xl sm:w-auto"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleDelete}
                isDisabled={isDeleting}
                aria-busy={isDeleting}
                className="w-full rounded-xl bg-red-600 text-white sm:w-auto"
              >
                {isDeleting ? (
                  <>
                    <FiLoader className="animate-spin" aria-hidden />
                    Deleting...
                  </>
                ) : (
                  <>
                    <FiTrash2 aria-hidden />
                    Delete Crop
                  </>
                )}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
