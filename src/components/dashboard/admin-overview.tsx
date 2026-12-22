"use client";

import { FiDollarSign, FiPackage, FiUserCheck, FiUsers } from "react-icons/fi";
import { BuyerData as DashboardData, money } from "@/components/dashboard/buyer-dashboard";

type Stats = {
  totalUsers: number;
  totalOperators: number;
  pendingOperators: number;
  totalBatches: number;
  totalRevenue: number;
  ordersByMonth: { month: string; count: number }[];
};

const monthFormat = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "UTC" });

export default function AdminOverview() {
  return (
    <DashboardData<Stats> path="/admin/stats">
      {(stats) => {
        const peak = Math.max(1, ...stats.ordersByMonth.map(({ count }) => count));
        const cards = [
          { Icon: FiUsers, name: "Total Users", value: stats.totalUsers },
          { Icon: FiUserCheck, name: "Total Operators", value: stats.totalOperators },
          { Icon: FiPackage, name: "Total Batches", value: stats.totalBatches },
          { Icon: FiDollarSign, name: "Total Revenue", value: money.format(stats.totalRevenue) },
        ];
        return (
          <>
            <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map(({ Icon, name, value }) => (
                <div key={name} className="rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
                  <Icon className="size-5 text-green-800" aria-hidden />
                  <dt className="mt-3 text-sm font-semibold text-gray-700">{name}</dt>
                  <dd className="mt-1 break-words text-2xl font-bold text-green-950">{value.toLocaleString("en-BD")}</dd>
                  {name === "Total Operators" && <p className="text-sm text-gray-600">{stats.pendingOperators} pending verification</p>}
                </div>
              ))}
            </dl>
            <figure className="space-y-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm">
              <figcaption className="text-lg font-semibold text-green-950">Orders by month</figcaption>
              {stats.ordersByMonth.every(({ count }) => count === 0) && <p className="text-sm text-gray-600">No orders in the last six months.</p>}
              <ul className="space-y-3">
                {stats.ordersByMonth.map(({ month, count }) => (
                  <li key={month} className="grid grid-cols-[5.5rem_minmax(0,1fr)_auto] items-center gap-3 text-sm">
                    <span>{monthFormat.format(new Date(`${month}-01T00:00:00Z`))}</span>
                    <span aria-hidden="true" className="h-4 overflow-hidden rounded bg-green-50">
                      <span className="block h-full rounded bg-green-700" style={{ width: `${count / peak * 100}%` }} />
                    </span>
                    <span className="font-semibold tabular-nums">{count.toLocaleString("en-BD")}</span>
                  </li>
                ))}
              </ul>
            </figure>
          </>
        );
      }}
    </DashboardData>
  );
}
