import Link from "next/link";
import {
  FiAlertTriangle,
  FiCheckCircle,
  FiClock,
  FiPlus,
} from "react-icons/fi";
import { requireRole } from "@/lib/auth-server";
import { OperatorStats } from "@/components/dashboard/operator-dashboard";

export const instant = false;

export default async function OperatorDashboardPage() {
  const { user } = await requireRole("operator", "/dashboard/operator");
  const isVerified = Boolean(user.isVerified);

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] bg-[#14532d] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-lime-200">
              Farmer operator dashboard
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back, {user.name?.split(" ")[0] || "farmer"}
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
              {user.farmName
                ? `${user.farmName} · ${user.district || "Bangladesh"}`
                : "Manage your farm batches and connect with buyers."}
            </p>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
              isVerified
                ? "bg-lime-300 text-green-950"
                : "bg-yellow-300 text-yellow-950"
            }`}
          >
            {isVerified ? (
              <FiCheckCircle className="size-3.5" />
            ) : (
              <FiClock className="size-3.5" />
            )}
            {isVerified ? "Verified operator" : "Verification pending"}
          </span>
        </div>
      </div>

      {!isVerified ? (
        <div className="flex items-start gap-3 rounded-2xl border border-yellow-300 bg-yellow-50 p-5 text-yellow-950">
          <FiAlertTriangle className="mt-0.5 size-5 shrink-0" />
          <div>
            <h2 className="text-sm font-semibold">Verification pending</h2>
            <p className="mt-1 text-sm leading-6">
              Your account is waiting for admin verification. You can create
              batches after you are verified.
            </p>
          </div>
        </div>
      ) : null}

      <OperatorStats />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm">
        <div>
          <h2 className="text-lg font-semibold text-green-950">
            Create a harvest batch
          </h2>
          <p className="mt-1 text-sm leading-6 text-gray-700">
            Add a new batch so buyers can pre-order your fresh harvest.
          </p>
        </div>

        {isVerified ? (
          <Link
            href="/dashboard/operator/add-batch"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-green-800 px-5 text-sm font-semibold text-white transition hover:bg-green-900"
          >
            <FiPlus className="size-4" />
            Add Batch
          </Link>
        ) : (
          <button
            type="button"
            disabled
            title="Your account must be verified by an admin first."
            className="inline-flex h-11 cursor-not-allowed items-center gap-2 rounded-lg bg-gray-200 px-5 text-sm font-semibold text-gray-700"
          >
            <FiPlus className="size-4" />
            Add Batch
          </button>
        )}
      </div>
    </div>
  );
}
