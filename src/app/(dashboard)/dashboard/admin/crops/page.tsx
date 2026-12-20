import type { Metadata } from "next";
import AdminCrops from "@/components/dashboard/admin-crops";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export const metadata: Metadata = {
  title: "Manage Crops | KrishiHaat",
  description:
    "View and manage the master crop list used by KrishiHaat harvest batches.",
};

export default async function AdminCropsPage() {
  // Only admins can open this page. Other roles are sent to their own dashboard.
  await requireRole("admin", "/dashboard/admin/crops");

  return <AdminCrops />;
}
