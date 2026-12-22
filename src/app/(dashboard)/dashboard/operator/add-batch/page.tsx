import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import AddBatchForm from "@/components/dashboard/add-batch-form";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function AddBatchPage() {
  const { user } = await requireRole(
    "operator",
    "/dashboard/operator/add-batch",
  );

  // The Add Batch page is blocked until an admin verifies the operator.
  if (!user.isVerified) {
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-yellow-300 bg-yellow-50 p-6 text-yellow-950 sm:p-8">
        <h1 className="text-xl font-bold">Add Batch is locked</h1>
        <p className="mt-2 text-sm leading-6">
          Your account is waiting for admin verification. You can create
          batches after you are verified.
        </p>
        <Link
          href="/dashboard/operator"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
        >
          <FiArrowLeft className="size-4" />
          Back to operator dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/dashboard/operator"
          className="inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-900"
        >
          <FiArrowLeft className="size-4" />
          Back to operator dashboard
        </Link>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-green-950 sm:text-3xl">
          Add a harvest batch
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Share your upcoming harvest so buyers can pre-order it.
        </p>
      </div>

      <AddBatchForm
        operatorName={user.name}
        operatorEmail={user.email}
        farmName={user.farmName}
      />
    </div>
  );
}
