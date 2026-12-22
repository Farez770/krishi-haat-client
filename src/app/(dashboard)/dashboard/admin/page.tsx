import Link from "next/link";
import { FiArrowRight, FiShield, FiUsers } from "react-icons/fi";
import { requireRole } from "@/lib/auth-server";
import AdminOverview from "@/components/dashboard/admin-overview";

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
          Platform overview
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
          Manage crops, users, and operator verification from the admin panel.
        </p>
      </div>

      <AdminOverview />

      <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <FiUsers className="size-5 text-green-700" />
          <h2 className="text-lg font-semibold text-green-950">
            Operator verification
          </h2>
        </div>
        <p className="mt-1 max-w-xl text-sm text-gray-500">
          Operator verification has moved to Manage Users. Verify or unverify an
          operator from their row in the users table.
        </p>

        <Link
          href="/dashboard/admin/users"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-green-800 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-green-900"
        >
          Open Manage Users
          <FiArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
