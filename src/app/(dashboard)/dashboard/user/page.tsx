import { FiMapPin } from "react-icons/fi";
import { BuyerStats } from "@/components/dashboard/buyer-dashboard";
import { requireRole, type AppUser } from "@/lib/auth-server";

export const instant = false;

export default async function UserDashboardPage() {
  const session = await requireRole("user", "/dashboard/user");
  const user = session.user as AppUser;

  return (
    <div className="space-y-6">
      <div className="rounded-[24px] bg-[#14532d] p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-lime-200">Buyer dashboard</p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome back, {user.name?.split(" ")[0] || "friend"}
        </h1>
        <p className="mt-2 max-w-xl text-sm leading-6 text-lime-50/85">
          Track your harvest pre-orders and deliveries from verified farmer
          groups across Bangladesh.
        </p>

        <div className="mt-5 flex flex-wrap gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-lime-50">
            <FiMapPin className="size-3.5" />
            {user.district || "District not set"}
          </span>
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-lime-50">
            {user.email}
          </span>
        </div>
      </div>

      <BuyerStats />

      <div className="rounded-2xl border border-green-900/10 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-green-950">
          Start pre-ordering
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-700">
          Browse open harvest batches from verified farmer groups. Your
          pre-orders and delivery updates will be shown on this dashboard.
        </p>
      </div>
    </div>
  );
}
