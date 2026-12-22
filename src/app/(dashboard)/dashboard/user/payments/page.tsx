import { PaymentHistory } from "@/components/dashboard/buyer-dashboard";
import { requireRole } from "@/lib/auth-server";

export const instant = false;

export default async function PaymentHistoryPage() {
  await requireRole("user", "/dashboard/user/payments");
  return <PaymentHistory />;
}
