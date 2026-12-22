import { AdminBatches } from "@/components/dashboard/admin-records";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function AdminBatchesPage() {
  await requireRole("admin", "/dashboard/admin/batches");
  return <AdminBatches />;
}
