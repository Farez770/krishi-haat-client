import { redirect } from "next/navigation";
import { dashboardPath, requireUser } from "@/lib/auth-server";

export const instant = false;

export default async function DashboardPage() {
  const session = await requireUser("/dashboard");
  redirect(dashboardPath(session.user.role));
}
