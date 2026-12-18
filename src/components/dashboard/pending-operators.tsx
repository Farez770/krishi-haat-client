"use client";

import { useEffect, useState } from "react";
import { toast } from "@heroui/react";
import {
  FiCheck,
  FiMail,
  FiMapPin,
  FiPhone,
  FiRefreshCw,
  FiUser,
} from "react-icons/fi";
import { apiFetch } from "@/lib/api";

type PendingOperator = {
  _id: string;
  name?: string;
  email?: string;
  phone?: string;
  district?: string;
  farmName?: string;
  createdAt?: string;
};

export default function PendingOperators() {
  const [operators, setOperators] = useState<PendingOperator[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  async function loadOperators() {
    setLoading(true);

    try {
      const data = await apiFetch<PendingOperator[]>(
        "/admin/operators/pending",
      );
      setOperators(data);
    } catch (error) {
      toast.danger(
        error instanceof Error
          ? error.message
          : "Could not load pending operators.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialOperators() {
      try {
        const data = await apiFetch<PendingOperator[]>(
          "/admin/operators/pending",
        );

        if (!cancelled) setOperators(data);
      } catch (error) {
        if (!cancelled) {
          toast.danger(
            error instanceof Error
              ? error.message
              : "Could not load pending operators.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadInitialOperators();

    return () => {
      cancelled = true;
    };
  }, []);

  async function verifyOperator(id: string) {
    setVerifyingId(id);

    try {
      await apiFetch(`/admin/operators/${id}/verify`, {
        method: "PATCH",
      });

      setOperators((current) =>
        current.filter((operator) => operator._id !== id),
      );
      toast.success("Operator verified successfully.");
    } catch (error) {
      toast.danger(
        error instanceof Error ? error.message : "Could not verify operator.",
      );
    } finally {
      setVerifyingId(null);
    }
  }

  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="h-28 animate-pulse rounded-xl border border-gray-200 bg-gray-50"
          />
        ))}
      </div>
    );
  }

  if (operators.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-green-300 bg-green-50/60 p-6 text-center">
        <p className="text-sm font-medium text-green-900">
          No operators are waiting for verification.
        </p>
        <button
          type="button"
          onClick={loadOperators}
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
        >
          <FiRefreshCw className="size-4" />
          Refresh list
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {operators.map((operator) => (
        <div
          key={operator._id}
          className="rounded-xl border border-green-900/10 bg-white p-4 shadow-sm sm:p-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-sm font-semibold text-green-950">
                <FiUser className="size-4 text-green-700" />
                {operator.name || "Unnamed operator"}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                {operator.farmName || "Farm name not provided"}
              </p>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1.5">
                  <FiMail className="size-3.5" />
                  {operator.email}
                </span>
                {operator.phone ? (
                  <span className="inline-flex items-center gap-1.5">
                    <FiPhone className="size-3.5" />
                    {operator.phone}
                  </span>
                ) : null}
                {operator.district ? (
                  <span className="inline-flex items-center gap-1.5">
                    <FiMapPin className="size-3.5" />
                    {operator.district}
                  </span>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={() => verifyOperator(operator._id)}
              disabled={verifyingId === operator._id}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-green-800 px-4 text-sm font-semibold text-white transition hover:bg-green-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <FiCheck className="size-4" />
              {verifyingId === operator._id ? "Verifying..." : "Verify"}
            </button>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={loadOperators}
        className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
      >
        <FiRefreshCw className="size-4" />
        Refresh list
      </button>
    </div>
  );
}
