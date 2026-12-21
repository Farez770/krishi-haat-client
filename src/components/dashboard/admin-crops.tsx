"use client";

import { useEffect, useState } from "react";
import { Alert, Button, Chip, Spinner, Table } from "@heroui/react";
import { FaSeedling } from "react-icons/fa6";
import {
  FiEdit2,
  FiPlus,
  FiPower,
  FiRefreshCw,
  FiTrash2,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";
import AddCropModal from "@/components/dashboard/add-crop-modal";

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
          className="h-11 rounded-xl bg-lime-300 px-5 text-sm font-semibold text-green-950 hover:bg-lime-200"
        >
          <FiPlus aria-hidden />
          Add Crop
        </Button>
      </div>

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
            <p className="mt-1 max-w-md text-sm leading-6 text-gray-500">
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
                            <p className="mt-0.5 line-clamp-2 max-w-xs text-xs leading-5 text-gray-500">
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
                            isDisabled
                            aria-label={`Edit ${crop.name}`}
                            className="size-9 rounded-lg border border-green-900/10 bg-white text-green-800"
                          >
                            <FiEdit2 aria-hidden />
                          </Button>

                          <Button
                            type="button"
                            isIconOnly
                            size="sm"
                            variant="ghost"
                            isDisabled
                            aria-label={`${crop.isActive ? "Deactivate" : "Activate"} ${crop.name}`}
                            className={
                              crop.isActive
                                ? "size-9 rounded-lg border border-amber-200 bg-amber-50 text-amber-700"
                                : "size-9 rounded-lg border border-green-200 bg-green-50 text-green-700"
                            }
                          >
                            <FiPower aria-hidden />
                          </Button>

                          <Button
                            type="button"
                            isIconOnly
                            size="sm"
                            variant="ghost"
                            isDisabled
                            aria-label={`Delete ${crop.name}`}
                            className="size-9 rounded-lg border border-red-200 bg-red-50 text-red-600"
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
    </div>
  );
}
