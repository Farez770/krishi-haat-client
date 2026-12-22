import { Spinner } from "@heroui/react";

export default function DashboardLoading() {
  return (
    <div role="status" aria-live="polite" className="flex items-center gap-3 rounded-2xl border border-green-100 bg-white p-6 text-sm font-medium text-green-950">
      <Spinner size="sm" color="current" aria-hidden /> Loading dashboard…
    </div>
  );
}
