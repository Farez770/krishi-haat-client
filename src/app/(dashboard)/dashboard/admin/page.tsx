import { FiShield, FiUsers } from "react-icons/fi";
import PendingOperators from "@/components/dashboard/pending-operators";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function AdminDashboardPage() {
  await requireRole("admin", "/dashboard/admin");

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] bg-[#14532d] p-6 text-white sm:p-8">
        <p className="flex items-center gap-2 text-sm font-medium text-lime-200">
          <FiShield className="size-4" />
          Admin dashboard
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Operator verification
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
          Review new farmer operator accounts. Verified operators can create
          harvest batches.
        </p>
      </div>

      <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <FiUsers className="size-5 text-green-700" />
          <h2 className="text-lg font-semibold text-green-950">
            Operators waiting for verification
          </h2>
        </div>
        <p className="mt-1 text-sm text-gray-500">
          Approve an operator after checking their farm details.
        </p>

        <div className="mt-5">
          <PendingOperators />
        </div>
      </div>
    </div>
  );
}
