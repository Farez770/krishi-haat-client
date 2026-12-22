import { AdminTransactions } from "@/components/dashboard/admin-records";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function AdminTransactionsPage() {
  await requireRole("admin", "/dashboard/admin/transactions");
  return <AdminTransactions />;
}
