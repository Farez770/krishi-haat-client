import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";
import AddBatchForm from "@/components/dashboard/add-batch-form";
import { OperatorVerificationWarning } from "@/components/dashboard/operator-dashboard";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function AddBatchPage() {
  const { user } = await requireRole(
    "operator",
    "/dashboard/operator/add-batch",
  );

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
        {user.isVerified && (
          <p className="mt-1 text-sm text-gray-500">
            Share your upcoming harvest so buyers can pre-order it.
          </p>
        )}
      </div>

      {user.isVerified ? (
        <AddBatchForm
          operatorName={user.name}
          operatorEmail={user.email}
          farmName={user.farmName}
        />
      ) : <OperatorVerificationWarning />}
    </div>
  );
}
