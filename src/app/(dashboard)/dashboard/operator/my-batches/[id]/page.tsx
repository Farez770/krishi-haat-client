import { notFound } from "next/navigation";
import { OperatorBatchOrders } from "@/components/dashboard/operator-dashboard";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function BatchOrdersPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[a-f\d]{24}$/i.test(id)) notFound();
  await requireRole("operator", `/dashboard/operator/my-batches/${id}`);
  return <OperatorBatchOrders batchId={id} />;
}
