import MyOrders from "@/components/dashboard/my-orders";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function MyOrdersPage() {
  await requireRole("user", "/dashboard/user/orders");
  return <MyOrders />;
}
